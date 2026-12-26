// Exercise real Chromium tab zoom in an isolated profile, independent of OS settings.
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chromium, expect} from '@playwright/test'

const site = new URL(process.argv[2])
if (site.hostname !== '127.0.0.1' || site.protocol !== 'http:') throw Error('Use a local HTTP preview')
const extension = mkdtempSync(join(tmpdir(), 'dojo-zoom-'))
let context
try {
  writeFileSync(join(extension, 'manifest.json'), JSON.stringify({
    manifest_version: 3, name: 'Local zoom check', version: '1',
    background: {service_worker: 'zoom.js'},
  }))
  writeFileSync(join(extension, 'zoom.js'), 'chrome.runtime.onInstalled.addListener(() => {})')
  context = await chromium.launchPersistentContext('', {
    channel: 'chromium', headless: true, viewport: null,
    args: ['--window-size=1280,960', '--disable-extensions-except=' + extension, '--load-extension=' + extension],
  })
  const page = context.pages()[0]
  const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker')
  await page.goto(site.href)
  const width = () => page.evaluate(() => innerWidth)
  const before = await width()
  const zoom = await worker.evaluate(async () => {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true})
    await chrome.tabs.setZoom(tab.id, 2)
    return chrome.tabs.getZoom(tab.id)
  })
  expect(zoom).toBe(2)
  await expect.poll(width).toBe(Math.round(before / 2))
  console.log('Chromium 200% zoom', before, '→', await width())
  async function verify(label, control) {
    await expect(control).toBeVisible()
    await control.scrollIntoViewIfNeeded()
    const layout = await control.evaluate(el => {
      const rect = el.getBoundingClientRect()
      const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
      return {
        fits: document.documentElement.scrollWidth <= innerWidth,
        inView: rect.left >= 0 && rect.right <= innerWidth,
        reachable: el.contains(hit),
      }
    })
    console.log(label, layout)
    expect(layout).toEqual({fits: true, inView: true, reachable: true})
  }
  const button = name => page.getByRole('button', {name, exact: true})
  const editor = page.getByRole('textbox', {name: 'Code editor'})
  await verify('Editor', editor)
  await expect(editor).toHaveAccessibleDescription(/Ctrl\+M toggles Tab/)
  await editor.focus()
  await page.keyboard.press('Control+m')
  await page.keyboard.press('Tab')
  await expect(button('Redo')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(button('Run example')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.locator('.run')).toBeFocused()
  await verify('Practice action', page.locator('.run'))
  await verify('Menu', button('Menu'))
  await button('Menu').click()
  await page.getByRole('link', {name: 'System design', exact: true}).click()
  const question = page.locator('.design-list a[href$="/system-design/03-typeahead"]')
  await verify('Design catalog', question)
  await question.click()
  await verify('Reader', button('Build design'))
  await button('Build design').click()
  await verify('Components', button('Components'))
  await button('Components').click()
  await verify('Palette', button('Add API'))
  await button('Add API').click()
  await page.keyboard.press('Escape')
  await expect(button('Components')).toBeFocused()
  await verify('Review action', button('Check structure'))
  await button('Check structure').click()
  await expect(page.locator('.studio-review')).toHaveAttribute('data-review', 'current')
} finally {
  await context?.close()
  rmSync(extension, {recursive: true, force: true})
}
