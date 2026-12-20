import {readFileSync} from 'node:fs'
import {expect, test, type Page} from '@playwright/test'

async function clearStudio(page: Page) {
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase('algo-dojo-studio')
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error ?? new Error('Could not clear studio storage.'))
    request.onblocked = () => reject(new Error('Studio storage is still open.'))
  }))
}

test('denied clipboard keeps the diagram selectable and leaves the draft unchanged', async ({page}) => {
  await page.addInitScript(() => {
    const reject = () => Promise.reject(new DOMException('denied', 'NotAllowedError'))
    try {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {writeText: reject},
      })
    } catch {
      const clipboard = navigator.clipboard
      if (clipboard) clipboard.writeText = reject
    }
  })
  await page.goto('./#/system-design/16-notifications')
  await clearStudio(page)
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')
  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  await expect(page.locator('.studio-bytes')).toContainText('"label":"API"')
  const before = await page.locator('.studio-bytes').textContent()

  await page.getByRole('button', {name: 'Copy Mermaid', exact: true}).click()
  const area = page.getByRole('textbox', {name: 'Mermaid diagram text'})
  await expect(area).toBeVisible()
  await expect(area).toHaveValue(/flowchart LR\s+n1\["API"\]/)
  await expect(page.getByText('Geometry and configuration stay in the JSON backup.')).toBeVisible()
  expect(await page.locator('.studio-bytes').textContent()).toBe(before)

  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', {name: 'Download Mermaid', exact: true}).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('notifications-diagram.txt')
  const path = await download.path()
  if (!path) throw new Error('Download was not saved.')
  expect(readFileSync(path, 'utf8')).toBe(await area.inputValue())
  expect(readFileSync(path, 'utf8')).not.toContain('"schemaVersion"')
  expect(await page.locator('.studio-bytes').textContent()).toBe(before)
})
