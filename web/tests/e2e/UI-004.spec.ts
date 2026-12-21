import {expect, test, type Page} from '@playwright/test'
import {readFileSync} from 'node:fs'

const pass = readFileSync('fixtures/pass.js.txt', 'utf8')

function stamp(date: Date) {
  return date.toISOString().replace(/\.\d{3}Z$/, '+00:00')
}

function drillRecord(session: object, rounds: object[] = []) {
  return {version: 1, katas: {}, drill: {session, rounds}}
}

async function seed(page: Page, state: object) {
  await page.evaluate(value => localStorage.setItem('algo-dojo:v1', JSON.stringify(value)), state)
  await page.reload()
}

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
  await expect(row).toContainText('JS solved')
  await expect(row).toContainText('PY open')
  await page.keyboard.press('Escape')
  await page.getByRole('button', {name: 'Python'}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  await expect(page.getByText('Hint 1 of 3')).toBeVisible()
  await page.getByRole('button', {name: /Browse/}).click()
  const again = page.getByRole('dialog', {name: 'Kata catalog'}).getByRole('link', {name: /Phrase palindrome/})
  await expect(again).toContainText('JS solved')
  await expect(again).toContainText('PY open')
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

test('the drill clock can be idle, running, over budget, graded, or untimed', async ({page}) => {
  await page.goto('./')
  const timer = page.locator('.timer-slot')
  await expect(timer).toBeHidden()
  await expect(timer).toHaveAttribute('data-state', 'idle')
  await expect(timer).toHaveAttribute('role', 'timer')
  await expect(timer).toHaveAttribute('aria-label', 'Drill timer')
  await expect(timer).toHaveAttribute('aria-live', 'off')

  await seed(page, drillRecord({
    kata_ids: ['01'],
    started_at: stamp(new Date()),
    budget_minutes: 15,
    timed: true,
    lang: 'js',
  }))
  await expect(page.getByRole('timer', {name: 'Drill timer'})).toBeVisible()
  await expect(timer).toHaveAttribute('data-state', 'running')
  await expect(timer).toHaveAttribute('aria-live', 'off')
  await expect(timer).toContainText('min')
  await expect(timer).not.toContainText('over')
  await expect(timer).not.toContainText('graded')

  const old = '2020-01-01T00:00:00+00:00'
  await seed(page, drillRecord({
    kata_ids: ['01'],
    started_at: old,
    budget_minutes: 15,
    timed: true,
    lang: 'js',
  }))
  await expect(timer).toHaveAttribute('data-state', 'over-budget')
  await expect(timer).toContainText('over')
  await expect(timer).toHaveCSS('color', 'rgb(164, 55, 28)')
  await expect(timer).toHaveAttribute('aria-live', 'off')

  await seed(page, drillRecord({
    kata_ids: ['01'],
    started_at: old,
    budget_minutes: 15,
    timed: true,
    lang: 'js',
  }, [{
    kata_ids: ['01'],
    started_at: old,
    elapsed_minutes: 20,
    budget_minutes: 15,
    timed: true,
    lang: 'js',
    results: [{kata_id: '01', outcome: 'failed'}],
  }]))
  await expect(timer).toHaveAttribute('data-state', 'graded')
  await expect(timer).toContainText('20.0 min')
  await expect(timer).toContainText('graded')
  const frozen = await timer.innerText()
  await page.waitForTimeout(1200)
  await expect(timer).toHaveText(frozen)

  await seed(page, drillRecord({
    kata_ids: ['01'],
    started_at: stamp(new Date()),
    budget_minutes: null,
    timed: false,
    lang: 'js',
  }))
  await expect(timer).toHaveAttribute('data-state', 'untimed')
  await expect(timer).toContainText('min')
  await expect(timer).not.toContainText('graded')
  await expect(timer).toHaveAttribute('aria-live', 'off')
})

test('a phone-width drill resumes and grades without a practice solve', async ({page}) => {
  await page.setViewportSize({width: 390, height: 800})
  await page.goto('./')
  await page.getByRole('button', {name: 'Menu', exact: true}).click()
  await page.getByRole('link', {name: 'Drills', exact: true}).click()
  await page.getByRole('button', {name: 'JavaScript'}).click()
  await page.getByRole('checkbox', {name: 'Timed'}).uncheck()
  await page.getByRole('button', {name: 'Start drill'}).click()
  const timer = page.getByRole('timer', {name: 'Drill timer'})
  await expect(timer).toBeVisible()
  await expect(timer).toHaveAttribute('data-state', 'untimed')
  await expect(page.locator('[data-clock="untimed"]')).toContainText('Untimed')
  await page.reload()
  await expect(page.getByRole('heading', {level: 1, name: 'Drills'})).toBeVisible()
  await expect(timer).toBeVisible()
  await expect(timer).toHaveAttribute('data-state', 'untimed')
  await expect(page.locator('.run')).toHaveCount(0)
  await expect(page.getByRole('button', {name: 'Stop', exact: true})).toHaveCount(0)
  await expect(page.getByRole('button', {name: 'Grade drill'})).not.toHaveClass(/\brun\b/)
  await page.getByRole('button', {name: 'Grade drill'}).click()
  await expect(page.getByRole('region', {name: 'Drill rounds'})).toBeVisible({timeout: 30000})
  await expect(page.getByText('This is not a practice solve.')).toBeVisible()
  await expect(page.getByText('Drill grades do not change practice solves.')).toBeVisible()
  await expect(timer).toHaveAttribute('data-state', 'graded')
  await expect(page.locator('.stop-grade')).toHaveCount(0)
  await page.getByRole('button', {name: 'Menu', exact: true}).click()
  await page.getByRole('link', {name: 'Practice', exact: true}).click()
  await expect(page.getByRole('status')).toHaveText('Ready')
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
  await expect(page.getByRole('region', {name: 'Follow-ups'})).toHaveCount(0)
  await page.getByRole('button', {name: /Browse/}).click()
  const row = page.getByRole('dialog', {name: 'Kata catalog'}).getByRole('link', {name: /Phrase palindrome/})
  await expect(row).toContainText('JS open')
  await expect(row).toContainText('PY open')
  await expect(row).not.toContainText('solved')
})
