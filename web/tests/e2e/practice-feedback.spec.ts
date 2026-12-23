import {expect, test} from '@playwright/test'

test('the header remembers the chosen language across navigation and reloads', async ({page}) => {
  await page.setViewportSize({width: 390, height: 820})
  await page.goto('./kata/phrase-palindrome')
  await page.getByRole('button', {name: 'Menu', exact: true}).click()
  const python = page.locator('header').getByRole('button', {name: 'Python'})
  await python.click()
  await page.keyboard.press('Escape')
  await page.getByLabel('Code editor').fill('# my draft')
  await page.goto('./kata/bubble-sort')
  await expect(page.getByLabel('Code editor')).toHaveValue(/def bubble_sort/)
  await page.reload()
  await page.getByRole('button', {name: 'Menu', exact: true}).click()
  await expect(python).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByLabel('Code editor')).toHaveValue(/def bubble_sort/)
  await page.goto('./kata/phrase-palindrome')
  await expect(page.getByLabel('Code editor')).toHaveValue('# my draft')
  await page.getByRole('button', {name: 'Menu', exact: true}).click()
  await page.getByRole('button', {name: 'JavaScript'}).click()
  await page.reload()
  await expect(page.getByLabel('Code editor')).toHaveValue(/export function phrasePalindrome/)
})

for (const language of ['JavaScript', 'Python']) {
  test(language + ' checks each palindrome case independently', async ({page}) => {
    await page.goto('./kata/phrase-palindrome')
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
    await page.getByRole('button', {name: /^Console/}).click()
    const output = page.getByRole('region', {name: 'Console output'})
    const errors = output.locator('.console-case[data-passed="false"]')
    await expect(errors).toHaveText(['Case 2 · Fail', 'Case 4 · Fail', 'Case 7 · Fail', 'Case 10 · Fail'])
    const last = output.locator('[data-group="test_digits_across_punctuation"]')
    await expect(last).toContainText(language === 'JavaScript'
      ? 'phrasePalindrome("1-a-2")' : 'phrase_palindrome("1-a-2")')
    await expect(last).toContainText(/Expected False · Actual true/i)
    await last.getByRole('button', {name: 'Case 10 · Fail'}).click()
    await expect(buttons.nth(9)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByLabel('Example arguments')).toHaveValue('["1-a-2"]')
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
  await page.goto('./kata/phrase-palindrome')
  await page.getByRole('button', {name: 'Python'}).click()
  await page.goto('./kata/bubble-sort')
  await expect(page.getByLabel('Code editor')).toHaveValue(/def bubble_sort/)
})

for (const language of ['JavaScript', 'Python']) {
  test(language + ' runs every independent example after an earlier failure', async ({page}) => {
    await page.goto('./kata/subsequence')
    await page.getByRole('button', {name: language}).click()
    const draft = language === 'JavaScript'
      ? 'export function containsSubsequence() { console.log("marker"); return true }'
      : 'def contains_subsequence(*args):\n    print("marker", end="", flush=True)\n    return True'
    await page.getByLabel('Code editor').fill(draft)
    await page.locator('.run').click()
    await expect(page.getByRole('status')).toHaveText(/^Failed/)
    await expect(page.locator('.cases button').nth(2)).toHaveAttribute('data-outcome', 'passed')
    await expect(page.locator('.cases button')).toHaveCount(10)
    await page.getByRole('button', {name: /^Console/}).click()
    const groups = page.locator('.console-group')
    await expect(groups).toHaveCount(10)
    await expect(groups.first()).toContainText('Case 1 · Pass')
    await expect(groups.nth(1)).toContainText('Case 2 · Fail')
    await expect(groups.nth(2)).toContainText('Case 3 · Pass')
    await expect(groups.first()).toContainText('marker')
    await expect(groups.last()).toContainText('marker')
    await groups.last().getByRole('button', {name: 'Case 10 · Fail'}).click()
    await expect(page.locator('.suite-check')).toBeVisible()
    await expect(page.getByRole('button', {name: 'Run example'})).toBeDisabled()
  })
}

for (const language of ['JavaScript', 'Python']) {
  test(language + ' links a stateful check to its console error and results row', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844})
    await page.goto('./kata/plain-stack')
    await page.getByRole('button', {name: language}).click()
    await page.locator('.run').click()
    await expect(page.getByRole('status')).toHaveText(/^Failed/)
    const cases = page.locator('.cases button')
    await expect(cases).toHaveCount(5)
    await expect(cases.nth(1)).toHaveAttribute('data-outcome', 'failed')
    await page.getByRole('button', {name: /^Console/}).click()
    await page.getByRole('button', {name: 'Case 2 · Fail', exact: true}).click()
    await expect(cases.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.suite-check')).toContainText('example')
    await expect(page.locator('.suite-check .diagnostic')).toBeVisible()
    await expect(page.getByLabel('Example arguments')).toHaveCount(0)
    await page.getByRole('button', {name: 'Results', exact: true}).click()
    await page.getByRole('button', {name: /View Case 3 /}).click()
    await expect(cases.nth(2)).toHaveAttribute('aria-pressed', 'true')
  })
}
