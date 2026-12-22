import {expect, test} from '@playwright/test'
import {readFileSync} from 'node:fs'

const typeahead = JSON.parse(readFileSync('../system-designs/03-typeahead/rubric.json', 'utf8'))

test('keyboard hints advance per gap, stay out of drafts and reset on new checks and navigation', async ({page}) => {
  const reveals: string[] = []
  page.on('request', request => {
    if (/reference-design-|system-designs\/answers\//.test(request.url())) reveals.push(request.url())
  })
  const button = (name: string) => page.getByRole('button', {name, exact: true})
  const check = async () => {
    await button('Build design').click()
    await button('Check structure').click()
    await expect(page.locator('.studio-review')).toHaveAttribute('data-review', 'current')
    await expect(page.locator('.studio-hints p')).toHaveCount(0)
  }
  await page.goto('./#/system-design/03-typeahead')
  await check()
  const draft = page.locator('.studio-bytes')
  const before = await draft.textContent()
  const finding = page.locator('.studio-findings > li').filter({has: page.locator('[data-finding="route-1"]')})
  const reveal = finding.locator('.studio-hints button')
  const [first, second] = typeahead.rules[0].hints
  await expect(reveal).toHaveAccessibleName(/Show hint 1 of 2 for /)
  await reveal.press('Enter')
  await expect(reveal).toBeFocused()
  await expect(finding).toContainText(first)
  await expect(finding).not.toContainText(second)
  await expect(page.locator('.studio-hints p')).toHaveCount(1)
  await reveal.press('Space')
  await expect(finding.locator('.studio-hints p')).toHaveText(['Hint 1 ' + first, 'Hint 2 ' + second])
  await expect(draft).toHaveText(before!)
  await expect(page.locator('[data-reference]')).toHaveCount(0)
  await reveal.press('Enter')
  await expect(finding.locator('.studio-hints p')).toHaveCount(0)
  await reveal.click()
  await button('Add API').click()
  await expect(page.locator('.studio-hints')).toHaveCount(0)
  await button('Check again').click()
  await expect(reveal).toHaveText('Show hint 1 of 2')
  await reveal.click()
  await page.reload()
  await check()
  await reveal.click()
  await page.goto('./#/system-design/04-news-feed')
  await check()
  await expect(page.locator('.studio-review')).not.toContainText(first)
  expect(reveals).toEqual([])
})
