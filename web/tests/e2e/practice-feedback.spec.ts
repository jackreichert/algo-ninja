import {expect, test} from '@playwright/test'

test('the header remembers the chosen language across navigation and reloads', async ({page}) => {
  await page.setViewportSize({width: 390, height: 820})
  await page.goto('./#phrase-palindrome')
  const python = page.locator('header').getByRole('button', {name: 'Python'})
  await python.click()
  await page.getByLabel('Code editor').fill('# my draft')
  await page.goto('./#bubble-sort')
  await expect(page.getByLabel('Code editor')).toHaveValue(/def bubble_sort/)
  await page.reload()
  await expect(python).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByLabel('Code editor')).toHaveValue(/def bubble_sort/)
  await page.goto('./#phrase-palindrome')
  await expect(page.getByLabel('Code editor')).toHaveValue('# my draft')
  await page.getByRole('button', {name: 'JavaScript'}).click()
  await page.reload()
  await expect(page.getByLabel('Code editor')).toHaveValue(/export function phrasePalindrome/)
})

for (const language of ['JavaScript', 'Python']) {
  test(language + ' checks each palindrome case independently', async ({page}) => {
    await page.goto('./#phrase-palindrome')
    await page.getByRole('button', {name: language}).click()
    const editor = page.getByLabel('Code editor')
    const draft = language === 'JavaScript'
      ? 'export function phrasePalindrome(text) { return true }'
      : 'def phrase_palindrome(text):\n    return True'
    await editor.fill(draft)
    await page.locator('.run').click()
    await expect(page.getByRole('status')).toHaveText(/^Failed/)
    const buttons = page.locator('.cases button')
    await expect(buttons.nth(0)).toHaveAttribute('data-outcome', 'passed')
    await expect(buttons.nth(1)).toHaveAttribute('data-outcome', 'failed')
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect(buttons.nth(2)).toHaveAttribute('data-outcome', 'passed')
    await expect(page.getByLabel('Example arguments')).toHaveValue('["race a car"]')
    await expect(page.locator('.panel:visible .comparison')).toContainText(/Actualtrue/i)
    await expect(page.getByRole('status')).toHaveText('Failed · 6/10')
    await expect(buttons.nth(9)).toHaveAttribute('data-outcome', 'failed')
    await buttons.first().click()
    await page.getByRole('button', {name: 'Results'}).click()
    await page.getByRole('button', {name: /View Case 2/}).click()
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await editor.fill(draft + '\n')
    await expect(page.locator('.cases [data-outcome="unchecked"]')).toHaveCount(10)
  })
}

test('storage denial still allows in-session language changes', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {get() { throw new Error('disabled') }})
  })
  await page.goto('./#phrase-palindrome')
  await page.getByRole('button', {name: 'Python'}).click()
  await page.goto('./#bubble-sort')
  await expect(page.getByLabel('Code editor')).toHaveValue(/def bubble_sort/)
})
