import {test, expect} from '@playwright/test'
import {readFileSync} from 'node:fs'

test('a completed check can be saved once, restored by rubric and deleted independently', async ({page}) => {
  const button = (name: string) => page.getByRole('button', {name, exact: true})
  const history = page.locator('.studio-history')
  await page.goto('./#/system-design/03-typeahead')
  await button('Build design').click()
  await button('Add API').click()
  await expect(button('Finish attempt')).toBeDisabled()
  await button('Check structure').click()
  await button('Finish attempt').click()
  await expect(history).toContainText('Attempt recorded locally')
  await expect(button('Finish attempt')).toBeDisabled()
  await button('Check again').click()
  await button('Finish attempt').click()
  await expect(history).toContainText('Local attempts (2)')
  await page.reload()
  await button('Build design').click()
  await history.locator('summary').click()
  await expect(history.locator('li')).toHaveCount(2)
  const download = page.waitForEvent('download')
  await button('Download history').click()
  const file = JSON.parse(readFileSync(await (await download).path(), 'utf8'))
  expect(file.exerciseId).toBe('typeahead')
  expect(Object.keys(file.records[0]).sort()).toEqual(['at','counts','id','rubricVersion'])
  file.records[0].rubricVersion += 1
  const restore = () => history.locator('input').setInputFiles({
    name: 'history.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)),
  })
  await restore()
  await expect(history).toContainText('History unchanged')
  page.once('dialog', dialog => dialog.accept())
  await button('Clear history').click()
  await expect(history.locator('li')).toHaveCount(0)
  await restore()
  await expect(history).toContainText('different version')
  await expect(history).toContainText('(current)')
  await restore()
  await expect(history.locator('li')).toHaveCount(2)
  await expect(page.locator('.studio-node')).toHaveCount(1)
})

test('aborted write does not report completion or lose previous attempts', async ({page}) => {
  const button = (name: string) => page.getByRole('button', {name, exact: true})
  await page.goto('./#/system-design/03-typeahead')
  await button('Build design').click()
  await button('Add API').click()
  await button('Check structure').click()
  await button('Finish attempt').click()
  const history = page.locator('.studio-history')
  await expect(history).toContainText('Local attempts (1)')
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put = function (...args) {
      const request = original.apply(this, args)
      if (this.name === 'attempts') request.onsuccess = () => this.transaction.abort()
      return request
    }
  })
  await button('Check again').click()
  await button('Finish attempt').click()
  await expect(history).toContainText('History unchanged')
  await page.reload()
  await button('Build design').click()
  await expect(history).toContainText('Local attempts (1)')
})
