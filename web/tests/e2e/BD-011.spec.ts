import {expect, test, type Page} from '@playwright/test'

async function confirmRedo(page: Page) {
  await page.getByRole('button', {name: 'Redo', exact: true}).click()
  const dialog = page.getByRole('dialog', {name: 'Redo this sheet'})
  await expect(dialog).toContainText('The current sheet will be archived and the stub restored.')
  await dialog.getByRole('button', {name: 'Archive and restore'}).click()
}

test('redo restores the stub and keeps both archived sheets', async ({page}) => {
  await page.goto('./')
  const editor = page.getByLabel('Code editor')
  const stub = await editor.inputValue()
  await page.getByRole('button', {name: 'Next hint', exact: true}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)

  const first = `${stub}\n// attempt one\n`
  const second = `${stub}\n// attempt two\n`
  await editor.fill(first)
  await confirmRedo(page)
  await expect(editor).toHaveValue(stub)
  await expect(page.locator('[data-hint]')).toHaveCount(0)
  await expect(page.getByRole('button', {name: 'Run example'})).toBeEnabled()
  await expect(page.getByRole('button', {name: 'Reset', exact: true})).toHaveCount(0)

  const archived = page.getByRole('region', {name: 'Archived attempts'})
  await expect(archived).toBeVisible()
  await archived.locator('summary').click()
  expect(await archived.locator('pre').textContent()).toBe(first)
  await editor.fill(second)
  await confirmRedo(page)
  await expect(editor).toHaveValue(stub)
  await expect(archived.locator('li')).toHaveCount(2)
  expect(await archived.locator('pre').nth(0).textContent()).toBe(first)
  expect(await archived.locator('pre').nth(1).textContent()).toBe(second)

  await page.getByRole('button', {name: 'Python'}).click()
  await expect(page.getByRole('region', {name: 'Archived attempts'})).toHaveCount(0)
  await expect(editor).not.toHaveValue(first)
  await page.reload()
  await expect(page.getByRole('button', {name: 'Python'})).toHaveAttribute('aria-pressed', 'true')
  await expect(editor).toHaveValue(/def phrase_palindrome/)
  await expect(archived).toHaveCount(0)
  await page.getByRole('button', {name: 'JavaScript'}).click()
  await expect(page.getByLabel('Code editor')).toHaveValue(stub)
  await expect(page.getByRole('region', {name: 'Archived attempts'}).locator('li')).toHaveCount(2)
})
