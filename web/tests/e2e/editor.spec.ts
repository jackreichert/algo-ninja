import {test, expect} from '@playwright/test'

for (const lang of ['JavaScript', 'Python']) {
  const js = lang === 'JavaScript'
  test(lang + ' smart keys, indent, undo and keyboard exit', async ({page}) => {
    await page.goto('./')
    await page.getByRole('button', {name: lang}).click()
    const editor = page.getByLabel('Code editor')
    const head = js ? 'function add(a, b) ' : 'def add(a, b):'
    await editor.fill(head)
    if (js) await page.keyboard.type('{')
    await editor.press('Enter')
    await page.keyboard.type('return a + b')
    const unit = js ? '  ' : '    '
    await expect(editor).toHaveValue(head + (js ? '{' : '') + '\n' + unit + 'return a + b' + (js ? '\n}' : ''))
    await editor.fill('one\ntwo')
    await editor.selectText()
    await editor.press('Tab')
    await expect(editor).toHaveValue(unit + 'one\n' + unit + 'two')
    await editor.press('Shift+Tab')
    await expect(editor).toHaveValue('one\ntwo')
    await editor.fill('')
    await editor.press('Tab')
    await expect(editor).toHaveValue(unit)
    await editor.press('Backspace')
    await expect(editor).toHaveValue('')
    await editor.press('Control+m')
    await editor.press('Tab')
    await expect(editor).not.toBeFocused()
  })

  test(lang + ' formats on demand without executing or losing invalid code', async ({page}) => {
    const requests: string[] = []
    page.on('request', r => requests.push(r.url()))
    await page.goto('./')
    await page.getByRole('button', {name: lang}).click()
    const editor = page.getByLabel('Code editor')
    const format = page.getByRole('button', {name: 'Format', exact: true})
    const original = js ? 'const x={a:1,b:2}' : 'x=[1,2,3]'
    await editor.fill(original)
    expect(requests.some(url => url.includes('ruff_wasm') || url.includes('formatter.worker'))).toBe(false)
    await format.click()
    await expect(editor).toHaveValue(js ? 'const x = { a: 1, b: 2 };\n' : 'x = [1, 2, 3]\n')
    await editor.press('ControlOrMeta+z')
    await expect(editor).toHaveValue(original)
    await editor.press('ControlOrMeta+Shift+z')
    await expect(editor).not.toHaveValue(original)
    await editor.fill('if (')
    await format.click()
    await expect(page.locator('.format-note')).toContainText('unchanged')
    await expect(editor).toHaveValue('if (')
    await expect(page.locator('iframe')).toHaveCount(0)
    expect(requests.some(url => url.includes('ruff_wasm'))).toBe(!js)
  })
}

test('a late format cannot overwrite another sheet', async ({page}) => {
  await page.addInitScript(() => {
    // Deliver a queued result even after cancellation to exercise the identity guard.
    class DelayedWorker {
      onmessage?: (event: MessageEvent) => void
      postMessage() {
        window.addEventListener('finish-test-format', () => {
          this.onmessage?.(new MessageEvent('message', {data: {text: 'const old = 1;'}}))
        }, {once: true})
      }
      terminate() { document.body.dataset.formatCancelled = 'yes' }
    }
    Object.defineProperty(window, 'Worker', {value: DelayedWorker})
  })
  await page.goto('./')
  const editor = page.getByLabel('Code editor')
  await editor.fill('const old=1')
  await page.getByRole('button', {name: 'Format', exact: true}).click()
  await expect(page.locator('.format-note')).toHaveText('Formatting…')
  await page.getByRole('button', {name: 'Python'}).click()
  await editor.fill('keep = 42')
  await expect(page.locator('body')).toHaveAttribute('data-format-cancelled', 'yes')
  await page.evaluate(() => window.dispatchEvent(new Event('finish-test-format')))
  await expect(editor).toHaveValue('keep = 42')
  await expect(page.locator('.format-note')).toHaveCount(0)
})
