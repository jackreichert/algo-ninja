import {expect, test} from '@playwright/test'
import {readFileSync} from 'node:fs'

const pass = readFileSync('fixtures/pass.js.txt', 'utf8')

test('a practice pass is saved locally and solved in that language only', async ({page}) => {
  await page.goto('./')
  await expect(page.getByText('Saved locally')).toHaveCount(0)
  await expect(page.locator('.actions')).toContainText('A clean single-kata pass is stored in this browser only.')
  await expect(page.locator('.actions .run')).toBeVisible()
  await page.getByRole('button', {name: 'Next hint', exact: true}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  await page.getByLabel('Code editor').fill(pass)
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveCount(1)
  await expect(page.getByRole('status')).toHaveText(/^Passed/)
  await expect(page.getByRole('region', {name: 'Follow-ups'})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Lesson', exact: true})).toBeVisible()
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
  await page.getByRole('button', {name: /Browse/}).click()
  const row = page.getByRole('dialog', {name: 'Kata catalog'}).getByRole('link', {name: /Phrase palindrome/})
  await expect(row).toContainText('JS ✓ Solved')
  await expect(row).toContainText('PY Open')
  await expect(row.locator('[data-sheet="js"]')).toHaveAttribute('data-status', 'solved')
  await expect(row.locator('[data-sheet="py"]')).toHaveAttribute('data-status', 'open')
  await expect(row.locator('[data-sheet="js"] .solved-when')).toHaveText(/^Solved \d{1,2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} UTC$/)
  await expect(row.locator('[data-sheet="py"] .solved-when')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await page.getByRole('button', {name: 'Python'}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  await expect(page.getByText('Hint 1 of 3')).toBeVisible()
  await page.getByRole('button', {name: /Browse/}).click()
  const again = page.getByRole('dialog', {name: 'Kata catalog'}).getByRole('link', {name: /Phrase palindrome/})
  await expect(again).toContainText('JS ✓ Solved')
  await expect(again).toContainText('PY Open')
  await page.setViewportSize({width: 390, height: 800})
  const mark = await again.locator('[data-sheet="py"]').boundingBox()
  const dialog = await page.getByRole('dialog', {name: 'Kata catalog'}).boundingBox()
  expect(mark).not.toBeNull()
  expect(dialog).not.toBeNull()
  expect(mark!.x).toBeGreaterThanOrEqual(dialog!.x)
  expect(mark!.x + mark!.width).toBeLessThanOrEqual(dialog!.x + dialog!.width + 1)
})

test('redo asks before archiving, and an invalid backup does not replace the sheet', async ({page}) => {
  await page.goto('./')
  const editor = page.getByLabel('Code editor')
  const stub = await editor.inputValue()
  const draft = `${stub}\n// keep\n`
  await editor.fill(draft)
  await expect(page.locator('[data-save="saved"]')).toBeVisible()

  await page.evaluate(() => {
    const original = File.prototype.text
    File.prototype.text = function () {
      const file = this
      return new Promise(resolve => {
        ;(window as unknown as {__releaseFile?: () => void}).__releaseFile = () => resolve(original.call(file))
      })
    }
  })
  let asked = false
  page.on('dialog', dialog => {
    asked = true
    dialog.dismiss()
  })
  await page.locator('input[type="file"]').setInputFiles({
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"version": 99}'),
  })
  await expect(page.locator('[data-save="saving"]')).toHaveText('Saving')
  await page.evaluate(() => (window as unknown as {__releaseFile: () => void}).__releaseFile())
  await expect(page.getByText('That backup was not used.')).toBeVisible()
  await expect(editor).toHaveValue(draft)
  expect(asked).toBe(false)
  await expect(page.locator('[data-save="saved"]')).toBeVisible()

  await page.getByRole('button', {name: 'Redo', exact: true}).click()
  const redo = page.getByRole('dialog', {name: 'Redo this sheet'})
  await expect(redo).toContainText('The current sheet will be archived and the stub restored.')
  await page.keyboard.press('Escape')
  await expect(redo).toBeHidden()
  await expect(page.getByRole('button', {name: 'Redo', exact: true})).toBeFocused()
  await expect(editor).toHaveValue(draft)

  await page.evaluate(() => {
    const proto = Storage.prototype
    const original = proto.setItem
    proto.setItem = function (key: string, value: string) {
      if (value.includes('"archives"')) throw new DOMException('full', 'QuotaExceededError')
      return original.call(this, key, value)
    }
  })
  await page.getByRole('button', {name: 'Redo', exact: true}).click()
  await redo.getByRole('button', {name: 'Archive and restore'}).click()
  await expect(editor).toHaveValue(draft)
  await expect(page.getByRole('alert')).toContainText('This draft is still here.')
  await expect(page.getByRole('region', {name: 'Archived attempts'})).toHaveCount(0)
  await expect(page.locator('[data-save="unsaved"]')).toHaveText('Unsaved')
  await expect(page.getByText('Download a backup to keep this sheet.')).toBeVisible()
  await page.reload()
  await expect(page.getByLabel('Code editor')).toHaveValue(draft)
  await expect(page.getByRole('region', {name: 'Archived attempts'})).toHaveCount(0)
})

test('a failed save keeps the sheet and can be stored again', async ({page}) => {
  await page.addInitScript(() => {
    const proto = Storage.prototype
    const original = proto.setItem
    let block = true
    proto.setItem = function (...args: unknown[]) {
      if (block) throw new DOMException('full', 'QuotaExceededError')
      return original.apply(this, args as [string, string])
    }
    ;(window as unknown as {__allowSave?: () => void}).__allowSave = () => { block = false }
  })
  await page.goto('./')
  const editor = page.getByLabel('Code editor')
  await editor.fill('keep me\n')
  await expect(editor).toHaveValue('keep me\n')
  await expect(page.locator('[data-save="unsaved"]')).toHaveText('Unsaved')
  await expect(page.getByText('Download a backup to keep this sheet.')).toBeVisible()
  await page.getByRole('button', {name: 'Try saving again'}).click()
  await expect(page.locator('[data-save="unsaved"]')).toBeVisible()
  await page.evaluate(() => (window as unknown as {__allowSave: () => void}).__allowSave())
  await page.getByRole('button', {name: 'Try saving again'}).click()
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')
  await page.reload()
  await expect(page.getByLabel('Code editor')).toHaveValue('keep me\n')
})
