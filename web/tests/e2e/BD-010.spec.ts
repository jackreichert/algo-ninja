import {expect, test} from '@playwright/test'
import {readFileSync} from 'node:fs'

const pass = readFileSync('fixtures/pass.js.txt', 'utf8')

test('one hint survives reload and language switch, and stays on that kata', async ({page}) => {
  await page.goto('./')
  await expect(page.locator('[data-hint]')).toHaveCount(0)
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
  await page.getByRole('button', {name: 'Next hint', exact: true}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  await expect(page.getByText('Hint 1 of 3')).toBeVisible()
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
  await page.reload()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  await page.getByRole('button', {name: 'Python'}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  await expect(page.getByText('Hint 1 of 3')).toBeVisible()
  await page.getByRole('link', {name: /Next kata/}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(0)
  await expect(page.getByText('Hint 1 of 3')).toHaveCount(0)
  await page.goBack()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
})

test('a pass shows follow-ups and leaves the walkthrough closed', async ({page}) => {
  await page.goto('./')
  await page.getByLabel('Code editor').fill(pass)
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText(/^Passed/)
  const followups = page.getByRole('region', {name: 'Follow-ups'})
  await expect(followups).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Follow-ups', exact: true})).toBeVisible()
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
  await page.reload()
  await expect(followups).toBeVisible()
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
  await page.getByRole('button', {name: 'Lesson', exact: true}).click()
  await expect(page.locator('[data-walkthrough]')).toBeVisible()
})

test('a sort lesson opens its local animation under the site prefix', async ({page}) => {
  await page.goto('./#bubble-sort')
  for (const count of [1, 2, 3]) {
    await page.getByRole('button', {name: 'Next hint', exact: true}).click()
    await expect(page.locator('[data-hint]')).toHaveCount(count)
  }
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
  await page.getByRole('button', {name: 'Lesson', exact: true}).click()
  const image = page.locator('[data-walkthrough] img')
  await expect(image).toHaveAttribute('src', /\/algo-dojo\/media\/bubble-sort\/sort\.gif$/)
  await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await page.locator('[data-walkthrough] a[href="#/lessons/the-drill"]').click()
  await expect(page).toHaveURL(/\/algo-dojo\/#\/lessons\/the-drill$/)
  await expect(page.getByRole('article', {name: 'The drill'})).toBeVisible()
  await expect(page.locator('[data-walkthrough]')).toHaveCount(0)
})
