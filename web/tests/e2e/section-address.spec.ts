import {expect, test, type Page, type TestInfo} from '@playwright/test'

function open(page: Page, info: TestInfo, path: string) {
  const base = info.project.use.baseURL
  if (!base) throw new Error('missing baseURL')
  return page.goto(new URL(path, base).href)
}

test('system design and progress leave the kata path', async ({page}, info) => {
  await open(page, info, 'kata/phrase-palindrome#/system-design/page/readme')
  await expect(page).toHaveURL(/\/algo-dojo\/system-design\/page\/readme$/)
  expect(new URL(page.url()).hash).toBe('')
  await expect(page.getByRole('heading', {name: 'System design practice', exact: true})).toBeVisible()
  await expect(page.getByRole('link', {name: "Alex Xu's System Design Interview course"}).first()).toBeVisible()
  await page.getByRole('link', {name: 'principles guide', exact: true}).click()
  await expect(page).toHaveURL(/\/algo-dojo\/system-design\/page\/principles$/)
  expect(new URL(page.url()).hash).toBe('')

  await open(page, info, 'kata/phrase-palindrome')
  await page.getByRole('link', {name: 'System design', exact: true}).click()
  await expect(page).toHaveURL(/\/algo-dojo\/system-design$/)
  await expect(page.getByRole('heading', {level: 1, name: 'System design', exact: true})).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/\/kata\/phrase-palindrome$/)
  await expect(page.getByLabel('Code editor')).toBeVisible()

  await open(page, info, 'kata/phrase-palindrome#/progress')
  await expect(page).toHaveURL(/\/algo-dojo\/progress$/)
  expect(new URL(page.url()).hash).toBe('')
  await expect(page.getByRole('heading', {name: 'Your progress', exact: true})).toBeVisible()
})

test('a lesson hash stays on its kata', async ({page}, info) => {
  await open(page, info, 'kata/bubble-sort#/lessons/the-drill')
  await expect(page).toHaveURL(/\/algo-dojo\/kata\/bubble-sort#\/lessons\/the-drill$/)
  await expect(page.getByRole('article', {name: 'The drill'})).toBeVisible()
})
