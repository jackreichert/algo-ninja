import {expect, test} from '@playwright/test'

test('old drill bookmarks return to practice and preserve historical sessions', async ({page}) => {
  await page.goto('./#/drills')
  await expect(page).toHaveURL(/\/kata\/phrase-palindrome$/)
  await expect(page.getByRole('link', {name: 'Drills', includeHidden: true})).toHaveCount(0)
  const drill = {
    session: {kata_ids: ['01'], started_at: '2026-01-01T00:00:00Z', budget_minutes: 15, timed: true, lang: 'js'},
    rounds: [],
  }
  await page.evaluate(drill => localStorage.setItem('algo-dojo:v1',
    JSON.stringify({version: 1, katas: {}, drill})), drill)
  await page.reload()
  await expect(page.getByRole('timer', {includeHidden: true})).toHaveCount(0)
  await page.getByLabel('Code editor').fill('// saved draft')
  await expect(page.locator('[data-save=saved]')).toBeVisible()
  await page.goto('./#/drills')
  await expect(page).toHaveURL(/\/kata\/phrase-palindrome$/)
  await expect(page.getByLabel('Code editor')).toHaveValue('// saved draft')
  await page.getByRole('button', {name: 'Redo', exact: true}).click()
  await page.getByRole('button', {name: 'Archive and restore'}).click()
  await expect(page.getByRole('region', {name: 'Archived attempts'})).toBeVisible()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('algo-dojo:v1')!))
  expect(saved.drill).toEqual(drill)
  expect(saved.archives[0].minutes).toBeUndefined()
})
