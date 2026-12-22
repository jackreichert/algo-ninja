// Use an isolated profile, never a learner's local storage or drafts.
import {readFileSync} from 'node:fs'
import {chromium, expect} from '@playwright/test'

const site = new URL(process.argv[2])
if (!site.pathname.endsWith('/')) throw new Error('The site base must end in /')
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const button = name => page.getByRole('button', {name, exact: true})
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
  })
  await page.goto(new URL('#phrase-palindrome', site).href)
  await page.reload()
  await expect(page.getByLabel('Code editor')).toBeVisible({timeout: 20000})
  for (const [label, ext] of [['JavaScript', 'js'], ['Python', 'py']]) {
    await button(label).click()
    const fixture = new URL('../fixtures/pass.' + ext + '.txt', import.meta.url)
    await page.getByLabel('Code editor').fill(readFileSync(fixture, 'utf8'))
    await page.locator('.run').click()
    await expect(page.getByRole('status')).toHaveText('Passed · 10/10', {timeout: 35000})
    console.log(label, 'passed 10/10')
  }
  await page.goto(new URL('#/system-design/03-typeahead', site).href)
  await page.reload()
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(site.hostname)
  const expectDesign = process.env.DOJO_FEATURE_systemDesign === 'true' ||
    (local && process.env.DOJO_PROFILE !== 'production' && process.env.DOJO_FEATURE_systemDesign !== 'false')
  if (!expectDesign) {
    await expect(page).toHaveURL(/#phrase-palindrome$/)
    await expect(page.getByLabel('Code editor')).toBeVisible()
    await expect(page.locator('a[href^="#/system-design"]')).toHaveCount(0)
    await expect(button('Menu')).toHaveCount(0)
    for (const route of ['#/system-design', '#/system-design/library', '#/system-design/page/intro']) {
      await page.goto(new URL(route, site).href)
      await expect(page).toHaveURL(/#phrase-palindrome$/)
    }
    console.log('System design hidden and deep links redirected')
  } else {
    await button('Build design').click()
    await button('Add API').click()
    await expect(page.locator('.studio-node')).toHaveCount(1)
    await button('Check structure').click()
    await expect(page.locator('.studio-review')).toHaveAttribute('data-review', 'current')
    await expect(page.locator('[data-finding]').first()).toBeVisible()
    console.log('Studio deep link, editing and review passed')
  }
  expect(errors).toEqual([])
} finally {
  await browser.close()
}
