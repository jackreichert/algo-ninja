import {expect, test} from '@playwright/test'

for (const language of ['JavaScript', 'Python']) {
  const js = language === 'JavaScript'
  const header = js ? 'export function phrasePalindrome() {' : 'def phrase_palindrome(text):'
  const close = js ? '}' : ''
  const body = js ? '  throw new Error("inside")' : '  raise ValueError("inside")'

  test(language + ' navigates to the exact learner frame and clears on edit', async ({page}) => {
    await page.goto('./')
    await page.getByRole('button', {name: language}).click()
    const editor = page.getByLabel('Code editor')
    const run = page.locator('.run')
    await editor.fill([header, '', body, close].join('\n'))
    await run.click()
    await expect(page.getByRole('status')).toHaveText(/^Failed/)
    await page.getByRole('button', {name: /^Console/}).click()
    const link = page.getByRole('button', {name: 'Go to line 3'}).first()
    await link.press('Enter')
    await expect(editor).toBeFocused()
    expect(await editor.evaluate((node: HTMLTextAreaElement) =>
      node.value.slice(node.selectionStart, node.selectionEnd))).toBe(body)
    await expect(page.locator('.numbers mark')).toHaveText('3')
    await editor.fill([header, js ? '  return false' : '  return False', close].join('\n'))
    await expect(page.locator('.diagnostic-line, .numbers mark')).toHaveCount(0)
    await run.click()
    await expect(page.getByRole('status')).toHaveText(/^Failed/)
    await expect(page.locator('.diagnostic-line')).toHaveCount(0)
  })

  test(language + ' example failure clears when switching languages', async ({page}) => {
    await page.goto('./')
    await page.getByRole('button', {name: language}).click()
    await page.getByLabel('Code editor').fill([header, body, close].join('\n'))
    await page.getByRole('button', {name: 'Run example'}).click()
    await expect(page.getByRole('button', {name: 'Go to line 2'})).toBeVisible()
    await page.getByRole('button', {name: js ? 'Python' : 'JavaScript'}).click()
    await expect(page.locator('.diagnostic-line, .numbers mark')).toHaveCount(0)
  })

  test(language + ' syntax, stale responses and timeout', async ({page}) => {
    await page.goto('./')
    await page.getByRole('button', {name: language}).click()
    const editor = page.getByLabel('Code editor')
    const run = page.locator('.run')
    const loop = [header, js ? '  while (true) {}' : '  while True: pass', close].join('\n')
    await editor.fill([header, js ? '  const x = ;' : '  x = )', close].join('\n'))
    await run.click()
    await expect(page.getByRole('button', {name: 'Go to line 2'})).toBeVisible()
    await editor.fill(loop)
    await run.click()
    await expect(page.getByRole('status')).toHaveText('Running')
    await editor.fill(loop + '\n')
    await expect(page.getByRole('status')).toHaveText('Ready')
    await run.click()
    await expect(page.getByRole('status')).toHaveText('Timed out')
    await expect(page.locator('.diagnostic-line, .numbers mark')).toHaveCount(0)
  })
}
