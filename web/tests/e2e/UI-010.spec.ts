import {readFileSync} from 'node:fs'
import {expect, test} from '@playwright/test'

test('empty profile, full pass, redo and confirmed backup replacement', async ({page}) => {
  await page.goto('./#/progress')
  await expect(page.getByText('Try Phrase palindrome', {exact: false})).toBeVisible()
  const counts = page.locator('.progress-stats dd')
  await expect(counts).toHaveText(['0 / 200', '0', '0', '0'])
  await page.getByRole('button', {name: 'Solved', exact: true}).click()
  await page.getByRole('button', {name: 'Clear filters'}).click()
  await page.getByText('Try Phrase palindrome', {exact: false}).click()
  await page.getByLabel('Code editor').fill(readFileSync('fixtures/pass.js.txt', 'utf8'))
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Passed · 10/10')
  const progress = page.getByRole('link', {name: 'Progress', exact: true})
  await progress.click()
  await expect(counts).toHaveText(['1 / 200', '1', '0', '0'])
  await page.locator('.progress-list a').first().click()
  await page.getByRole('button', {name: 'Redo', exact: true}).click()
  await page.getByRole('button', {name: 'Archive and restore'}).click()
  await progress.click()
  await expect(counts).toHaveText(['1 / 200', '1', '0', '0'])
  page.once('dialog', dialog => dialog.accept())
  await page.locator('input[type=file]').setInputFiles('fixtures/backups/practice-v1.json')
  await expect(counts).toHaveText(['1 / 200', '1', '1', '1'])
  await page.reload()
  await expect(counts).toHaveText(['1 / 200', '1', '1', '1'])
})

test('phone filters preserve course totals, preferred editor, draft and Back state', async ({page}) => {
  await page.setViewportSize({width: 360, height: 780})
  const pass = {passed: true, solves: 0, solvedAt: '2026-01-01T00:00:00Z'}
  await page.goto('./')
  await page.evaluate(mark => {
    localStorage.setItem('algo-ninja:language', 'py')
    localStorage.setItem('algo-dojo:v1', JSON.stringify({
      version: 1, hints: {}, archives: [], katas: {
        '01': {drafts: {}, progress: {py: mark}},
        '100': {drafts: {py: '# keep my draft'}, progress: {js: mark}},
        '200': {drafts: {}, progress: {js: mark, py: mark}},
      },
    }))
  }, pass)
  await page.reload()
  await page.getByRole('button', {name: 'Menu', exact: true}).click()
  await page.getByRole('link', {name: 'Progress', exact: true}).click()
  const rows = page.locator('.progress-list a')
  await expect(rows).toHaveCount(200)
  await expect(page.locator('main')).not.toContainText('keep my draft')
  await page.getByRole('button', {name: 'Open', exact: true}).click()
  await expect(rows).toHaveCount(197)
  await page.getByRole('button', {name: 'Solved', exact: true}).click()
  await expect(rows).toHaveCount(3)
  await page.getByLabel('Filter language').selectOption('js')
  await expect(rows).toHaveCount(2)
  const search = page.getByLabel('Search progress')
  await search.fill('100')
  await expect(rows).toHaveCount(1)
  await expect(rows).toContainText('JS ✓ Solved')
  await expect(rows).toContainText('PY Open')
  await expect(rows.locator('[data-mark="solved"] .solved-when')).toHaveText('Solved 1 Jan 2026, 00:00 UTC')
  await expect(page.locator('.progress-stats dd')).toHaveText(['3 / 200', '2', '2', '1'])
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await rows.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByLabel('Code editor')).toHaveValue('# keep my draft')
  await page.goBack()
  await expect(search).toHaveValue('100')
  await expect(page.getByLabel('Filter language')).toHaveValue('js')
  await expect(rows).toHaveCount(1)
  await search.fill('phrase-palindrome')
  await expect(rows).toHaveCount(0)
  await page.getByLabel('Filter language').selectOption('py')
  await expect(rows).toHaveCount(1)
})

test('storage warnings remain visible on Progress', async ({page}) => {
  await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', {get() {throw Error('disabled')}}) })
  await page.goto('./#/progress')
  await expect(page.getByRole('alert')).toContainText('unsaved')
  await expect(page.getByRole('button', {name: 'Download backup'})).toBeVisible()
})
