import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {expect, test, type Page} from '@playwright/test'

// Synthetic data exported by the pre-rename build at af04a51. Never refresh
// these fixtures with a current export, which would hide format regressions.
const practiceFile = 'fixtures/backups/practice-v1.json'
const studioFile = 'fixtures/backups/notifications-v1.json'
const practice = JSON.parse(readFileSync(practiceFile, 'utf8'))
const studio = JSON.parse(readFileSync(studioFile, 'utf8'))

async function download(page: Page, name: string) {
  const event = page.waitForEvent('download')
  await page.getByRole('button', {name, exact: true}).click()
  return JSON.parse(readFileSync(await (await event).path(), 'utf8'))
}

async function openStudio(page: Page) {
  await page.goto('./#/system-design/16-notifications')
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('.studio-bytes')).toBeAttached()
}

function corrupt(name: string, body: string) {
  return {name, mimeType: 'application/json', buffer: Buffer.from(body)}
}

test('pre-rename practice and studio backups survive rejected imports and reload', async ({page}) => {
  await page.goto('./kata/phrase-palindrome')
  const editor = page.getByLabel('Code editor')
  const practiceInput = page.locator('input[type=file]')
  const stored = () => page.evaluate(() => JSON.parse(localStorage.getItem('algo-dojo:v1')!))
  const drawing = () => page.locator('.studio-bytes').evaluate(el => JSON.parse(el.textContent!))

  await practiceInput.setInputFiles(practiceFile)
  await expect(editor).toHaveValue(practice.katas['01'].drafts.js)
  await expect(page.getByText('Hint 2 of 3')).toBeVisible()
  expect(await stored()).toEqual(practice)

  await openStudio(page)
  const studioInput = page.locator('.studio-savebar input[type=file]')
  page.once('dialog', dialog => dialog.accept())
  await studioInput.setInputFiles(studioFile)
  await expect.poll(drawing).toEqual(studio)
  await expect(page.locator('.studio-save')).toHaveAttribute('data-save', 'saved')
  expect(await stored()).toEqual(practice)

  await studioInput.setInputFiles(corrupt('broken.json', '{"schemaVersion":'))
  await expect(page.getByRole('alert')).toContainText('That backup was not used.')
  expect(await drawing()).toEqual(studio)

  await page.goto('./kata/phrase-palindrome')
  await practiceInput.setInputFiles(corrupt('broken.json', '{"version":'))
  await expect(page.getByText('That backup was not used.')).toBeVisible()
  expect(await stored()).toEqual(practice)

  await page.reload()
  await expect(editor).toHaveValue(practice.katas['01'].drafts.js)
  await page.getByRole('button', {name: 'Python', exact: true}).click()
  await expect(editor).toHaveValue(practice.katas['01'].drafts.py)
  expect(await download(page, 'Download backup')).toEqual(practice)
  await openStudio(page)
  await expect.poll(drawing).toEqual(studio)
  expect(await download(page, 'Download draft')).toEqual(studio)
  expect(await stored()).toEqual(practice)

  // Release rehearsal only. Serve a trusted local build on the same origin
  // so the old reader sees the records written by the new app.
  const legacy = process.env.REL005_LEGACY_DIST
  if (!legacy) return
  await test.step('restore the old site and then the candidate on the same origin', async () => {
    const base = new URL('./', page.url()).href
    const pattern = base + '**'
    await page.route(pattern, route => {
      const name = new URL(route.request().url()).pathname.slice(new URL(base).pathname.length)
      return route.fulfill({path: join(legacy, name || 'index.html')})
    })
    for (const brand of ['Algo Dojo', 'Algo Ninja']) {
      if (brand === 'Algo Ninja') await page.unroute(pattern)
      await page.goto('./kata/phrase-palindrome')
      await page.reload()
      await expect(page).toHaveTitle('Phrase palindrome · ' + brand)
      expect(await download(page, 'Download backup')).toEqual(practice)
      await openStudio(page)
      await expect.poll(drawing).toEqual(studio)
      expect(await download(page, 'Download draft')).toEqual(studio)
    }
  })
})

test('three-digit katas keep local drafts and hint depth after reload', async ({page}) => {
  for (const slug of ['tree-width', 'text-justify']) {
    await page.goto('./kata/' + slug)
    const editor = page.getByLabel('Code editor')
    await editor.fill('// synthetic draft for ' + slug)
    await page.getByRole('button', {name: 'Next hint'}).click()
    await expect(page.getByText('Hint 1 of 3')).toBeVisible()
    await expect(page.locator('[data-save=saved]')).toBeVisible()
    await page.reload()
    await expect(editor).toHaveValue('// synthetic draft for ' + slug)
    await expect(page.getByText('Hint 1 of 3')).toBeVisible()
  }
})
