import {expect, test, type Locator, type Page} from '@playwright/test'

// Screen-reader output, text-contrast ratios, and 200% browser zoom were not measured.
// This file does not claim WCAG conformance. No screenshot baselines are stored.

const widths = [320, 390, 735, 736, 1024] as const

type Box = {x: number, y: number, width: number, height: number}

async function pageFits(page: Page) {
  const viewport = page.viewportSize()?.width ?? 0
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(scrollWidth).toBeLessThanOrEqual(viewport)
}

async function boxOf(locator: Locator): Promise<Box> {
  const box = await locator.boundingBox()
  expect(box).not.toBeNull()
  return box!
}

function overlaps(a: Box, b: Box) {
  return a.x + a.width > b.x + 1
    && b.x + b.width > a.x + 1
    && a.y + a.height > b.y + 1
    && b.y + b.height > a.y + 1
}

async function expectNoOverlap(locators: Locator[]) {
  const boxes: Box[] = []
  for (const locator of locators) boxes.push(await boxOf(locator))
  for (let i = 0; i < boxes.length; i += 1) {
    for (let j = i + 1; j < boxes.length; j += 1) {
      expect(overlaps(boxes[i], boxes[j])).toBe(false)
    }
  }
}

async function withinViewport(page: Page, locator: Locator) {
  const viewport = page.viewportSize()?.width ?? 0
  const box = await boxOf(locator)
  expect(box.x).toBeGreaterThanOrEqual(-1)
  expect(box.x + box.width).toBeLessThanOrEqual(viewport + 1)
}

async function reachable(page: Page, locator: Locator) {
  await locator.scrollIntoViewIfNeeded()
  const box = await boxOf(locator)
  const view = page.viewportSize()
  expect(view).not.toBeNull()
  expect(box.width).toBeGreaterThan(0)
  expect(box.height).toBeGreaterThan(0)
  expect(box.x).toBeGreaterThanOrEqual(-1)
  expect(box.y).toBeGreaterThanOrEqual(-1)
  expect(box.x + box.width).toBeLessThanOrEqual(view!.width + 1)
  expect(box.y + box.height).toBeLessThanOrEqual(view!.height + 1)
  const hit = await locator.evaluate((el, point) => {
    const target = document.elementFromPoint(point.x, point.y)
    return !!target && (target === el || el.contains(target))
  }, {x: box.x + box.width / 2, y: box.y + Math.min(box.height / 2, box.height - 1)})
  expect(hit).toBe(true)
}

async function openSections(page: Page) {
  const menu = page.getByRole('button', {name: 'Menu', exact: true})
  if (await menu.isVisible()) {
    await reachable(page, menu)
    await menu.click()
  }
  const links = ['Practice', 'Drills', 'System design'].map(name => page.getByRole('link', {name, exact: true}))
  for (const link of links) {
    await expect(link).toBeVisible()
    await reachable(page, link)
  }
  await expectNoOverlap(links)
  await pageFits(page)
}

async function closeSections(page: Page) {
  const menu = page.getByRole('button', {name: 'Menu', exact: true})
  if (await menu.isVisible() && await menu.getAttribute('aria-expanded') === 'true') {
    await page.keyboard.press('Escape')
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
  }
}

async function expectFocusRing(locator: Locator) {
  await expect(locator).toBeFocused()
  const ring = await locator.evaluate(el => {
    const style = getComputedStyle(el)
    return {style: style.outlineStyle, width: Number.parseFloat(style.outlineWidth), color: style.outlineColor}
  })
  expect(ring.style === 'auto' || ring.style !== 'none').toBe(true)
  expect(ring.width).toBeGreaterThan(0)
  expect(ring.color).not.toBe('rgba(0, 0, 0, 0)')
}

async function tabTo(page: Page, locator: Locator) {
  for (let step = 0; step < 40; step += 1) {
    if (await locator.evaluate(el => el === document.activeElement)) return
    const editor = page.getByLabel('Code editor')
    if (await editor.evaluateAll(nodes => nodes.includes(document.activeElement as HTMLElement)) &&
        !(await page.locator('#editor-help').innerText()).includes('moves focus')) {
      await page.keyboard.press('Control+m')
    }
    await page.keyboard.press('Tab')
  }
  await expect(locator).toBeFocused()
}

async function notSolved(page: Page) {
  const stored = await page.evaluate(() => localStorage.getItem('algo-dojo:v1') ?? '')
  expect(stored).not.toContain('"passed":true')
}

for (const width of widths) {
  test(`practice actions stay reachable at ${width}px`, async ({page}) => {
    test.setTimeout(90_000)
    await page.setViewportSize({width, height: 900})
    await page.goto('./')
    await expect(page.getByRole('heading', {level: 1, name: 'Phrase palindrome'})).toBeVisible()
    await expect(page.getByRole('group', {name: /Kata 01/})).toBeVisible()
    const run = page.getByRole('button', {name: /Run tests/})
    const example = page.getByRole('button', {name: 'Run example'})
    const redo = page.getByRole('button', {name: 'Redo', exact: true})
    const editor = page.getByLabel('Code editor')
    await expect(example).toBeEnabled()
    await reachable(page, run)
    await reachable(page, example)
    await withinViewport(page, page.locator('article'))
    await withinViewport(page, page.locator('.desk'))
    await withinViewport(page, editor)
    await expectNoOverlap([redo, example, run])
    expect(overlaps(await boxOf(editor), await boxOf(run))).toBe(false)
    const brand = page.getByRole('link', {name: 'Algo Ninja', exact: true})
    const menu = page.getByRole('button', {name: 'Menu', exact: true})
    await reachable(page, brand)
    if (await menu.isVisible()) await expectNoOverlap([brand, menu])
    await openSections(page)
    await closeSections(page)
    await pageFits(page)

    await page.getByRole('button', {name: 'Console', exact: true}).click()
    const clear = page.getByRole('button', {name: 'Clear'})
    await reachable(page, clear)
    await expect(page.getByRole('region', {name: 'Console output'})).toBeVisible()
    await pageFits(page)

    await editor.fill('while (true) {}\n')
    await run.click()
    const stop = page.getByRole('button', {name: /Stop/})
    await expect(stop).toBeVisible()
    await reachable(page, stop)
    await expectNoOverlap([redo, example, stop])
    await openSections(page)
    await closeSections(page)
    await pageFits(page)
    await stop.click()
    await expect(page.getByRole('status')).toHaveText('Stopped')
    await expect(page.locator('.detail')).toHaveText('The run was cancelled.')
    await expect(page.locator('iframe')).toHaveCount(0)
    await notSolved(page)
  })

  test(`catalog, drills, and reader stay on screen at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height: 900})
    await page.goto('./')
    await page.getByRole('button', {name: /Browse/}).click()
    const dialog = page.getByRole('dialog', {name: 'Kata catalog'})
    await expect(dialog).toBeVisible()
    const row = dialog.getByRole('link', {name: /Phrase palindrome/})
    await expect(dialog.getByRole('searchbox', {name: 'Search katas'})).toBeVisible()
    await reachable(page, dialog.getByRole('button', {name: 'Close catalog'}))
    await reachable(page, row)
    await withinViewport(page, dialog)
    await withinViewport(page, row)
    expect(await dialog.getByRole('link').count()).toBeGreaterThan(1)
    await pageFits(page)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()

    await openSections(page)
    await page.getByRole('link', {name: 'Drills', exact: true}).click()
    await expect(page.getByRole('heading', {level: 1, name: 'Drills'})).toBeVisible()
    await reachable(page, page.getByRole('button', {name: 'Start drill'}))
    await expect(page.getByRole('button', {name: /Run tests|Stop/})).toHaveCount(0)
    await withinViewport(page, page.locator('main.drill-session'))
    await withinViewport(page, page.locator('main.drill-session select').first())
    await pageFits(page)

    const seen: string[] = []
    page.on('request', request => { seen.push(request.url()) })
    await openSections(page)
    await page.getByRole('link', {name: 'System design', exact: true}).click()
    await expect(page.getByRole('heading', {level: 1, name: 'System design'})).toBeVisible()
    await page.locator('.design-list a').first().click()
    const details = page.locator('main details')
    await expect(details).toHaveCount(1)
    await expect(details).toHaveJSProperty('open', false)
    await expect(details).not.toHaveAttribute('open')
    await expect(details.locator('summary')).toHaveText('Answers')
    await expect(details).toHaveText('Answers')
    await withinViewport(page, page.locator('main.reader'))
    await reachable(page, details.locator('summary'))
    await pageFits(page)
    expect(seen.some(url => url.includes('/system-designs/answers/'))).toBe(false)
  })
}

test('keyboard reaches the kata list, run, example, console, and clear', async ({page}) => {
  test.setTimeout(90_000)
  await page.setViewportSize({width: 1024, height: 900})
  await page.goto('./')
  const practice = page.getByRole('link', {name: 'Practice', exact: true})
  await tabTo(page, practice)
  await expectFocusRing(practice)
  const example = page.getByRole('button', {name: 'Run example'})
  await tabTo(page, example)
  await expectFocusRing(example)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Run error')
  await expect(page.locator('.detail')).toHaveText('The draft stopped with an error.')
  await notSolved(page)

  const editor = page.getByLabel('Code editor')
  await editor.fill('while (true) {}\n')
  const run = page.getByRole('button', {name: /Run tests/})
  await tabTo(page, run)
  await expectFocusRing(run)
  await page.keyboard.press('Enter')
  const stop = page.getByRole('button', {name: /Stop/})
  await expect(stop).toBeVisible()
  await expect(stop).toBeFocused()
  await expectFocusRing(stop)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Stopped')
  await expect(page.locator('iframe')).toHaveCount(0)

  const cases = page.getByRole('button', {name: 'Test cases'})
  await tabTo(page, cases)
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  const consoleTab = page.getByRole('button', {name: 'Console', exact: true})
  await expect(consoleTab).toBeFocused()
  await expect(consoleTab).toHaveAttribute('aria-pressed', 'true')
  await expectFocusRing(consoleTab)
  await page.keyboard.press('Tab')
  const clear = page.getByRole('button', {name: 'Clear'})
  await expect(clear).toBeFocused()
  await expectFocusRing(clear)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('region', {name: 'Console output'})).toContainText('Console cleared.')

  const browse = page.getByRole('button', {name: /Browse/})
  await tabTo(page, browse)
  await expectFocusRing(browse)
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', {name: 'Kata catalog'})
  const search = dialog.getByRole('searchbox', {name: 'Search katas'})
  await expect(search).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Shift+Tab')
  await expect(search).toBeFocused()
  await expectFocusRing(search)
  const row = dialog.getByRole('link', {name: /Phrase palindrome/})
  await tabTo(page, row)
  await expectFocusRing(row)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(browse).toBeFocused()
  await expectFocusRing(browse)
  await notSolved(page)
})

test('a phone keyboard reaches the same controls', async ({page}) => {
  test.setTimeout(90_000)
  await page.setViewportSize({width: 390, height: 800})
  await page.goto('./')
  const menu = page.getByRole('button', {name: 'Menu', exact: true})
  await tabTo(page, menu)
  await expectFocusRing(menu)
  await page.keyboard.press('Enter')
  const practice = page.getByRole('link', {name: 'Practice', exact: true})
  await expect(practice).toBeFocused()
  await expectFocusRing(practice)
  await page.keyboard.press('Tab')
  await expectFocusRing(page.getByRole('link', {name: 'Drills', exact: true}))
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()

  const example = page.getByRole('button', {name: 'Run example'})
  await tabTo(page, example)
  await expectFocusRing(example)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Run error')

  await page.getByLabel('Code editor').fill('while (true) {}\n')
  const run = page.getByRole('button', {name: /Run tests/})
  await tabTo(page, run)
  await expectFocusRing(run)
  await page.keyboard.press('Enter')
  const stop = page.getByRole('button', {name: /Stop/})
  await expect(stop).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Stopped')

  await tabTo(page, page.getByRole('button', {name: 'Test cases'}))
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  const consoleTab = page.getByRole('button', {name: 'Console', exact: true})
  await expect(consoleTab).toBeFocused()
  await expectFocusRing(consoleTab)
  await page.keyboard.press('Tab')
  const clear = page.getByRole('button', {name: 'Clear'})
  await expect(clear).toBeFocused()
  await expectFocusRing(clear)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('region', {name: 'Console output'})).toContainText('Console cleared.')

  const browse = page.getByRole('button', {name: /Browse/})
  await tabTo(page, browse)
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', {name: 'Kata catalog'})
  const search = dialog.getByRole('searchbox', {name: 'Search katas'})
  await expect(search).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Shift+Tab')
  await expectFocusRing(search)
  const row = dialog.getByRole('link', {name: /Phrase palindrome/})
  await tabTo(page, row)
  await expectFocusRing(row)
  await page.keyboard.press('Escape')
  await expect(browse).toBeFocused()
  await notSolved(page)
})

test('failure and saved locally are written, not only colored', async ({page}) => {
  await page.setViewportSize({width: 390, height: 800})
  await page.goto('./')
  await page.getByRole('button', {name: 'Logging demo'}).click()
  await expect(page.getByLabel('Code editor')).toHaveValue(/console\.log/)
  await page.getByRole('button', {name: /Run tests/}).click()
  const status = page.getByRole('status')
  await expect(status).toHaveText(/^Failed · \d+\/\d+$/)
  await expect(page.locator('.detail')).toHaveText('A test failed.')
  await page.getByRole('button', {name: 'Results'}).click()
  const failed = page.locator('.result[data-passed="false"]').first()
  await expect(failed).toContainText('× Fail')
  await expect(failed).toContainText('Actual')
  await expect(failed).toContainText('Expected')
  await expect(page.getByText('Saved locally')).toHaveCount(0)
  await notSolved(page)
  await pageFits(page)

  await page.getByRole('button', {name: 'My worksheet'}).click()
  await page.getByLabel('Code editor').fill('// kept locally\n')
  const saved = page.locator('[data-save="saved"]')
  await expect(saved).toHaveText('Saved locally')
  await reachable(page, saved)
  await notSolved(page)
  await pageFits(page)
})

test('python startup and a stopped run use different words', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800})
  await page.goto('./')
  let release = () => {}
  const held = new Promise<void>(resolve => { release = resolve })
  await page.route('**/runtime/pyodide.mjs', async route => {
    await held
    await route.abort().catch(() => {})
  })
  try {
    await page.getByRole('button', {name: 'Python'}).click()
    const editor = page.getByLabel('Code editor')
    const before = await editor.inputValue()
    await page.getByRole('button', {name: /Run tests/}).click()
    const status = page.getByRole('status')
    await expect(status).toHaveText('Starting Python')
    await expect(status).toHaveAttribute('data-phase', 'Starting Python')
    await expect(page.locator('.detail')).toHaveText('Loading the Python runtime.')
    const stop = page.getByRole('button', {name: /Stop/})
    await reachable(page, stop)
    await openSections(page)
    await closeSections(page)
    await pageFits(page)
    const starting = await status.innerText()
    const startingDetail = await page.locator('.detail').innerText()
    await stop.click()
    await expect(status).toHaveText('Stopped')
    await expect(status).toHaveAttribute('data-phase', 'Stopped')
    await expect(page.locator('.detail')).toHaveText('The run was cancelled.')
    const stopped = await status.innerText()
    const stoppedDetail = await page.locator('.detail').innerText()
    expect(starting).not.toBe(stopped)
    expect(startingDetail).not.toBe(stoppedDetail)
    await expect(editor).toHaveValue(before)
    await expect(page.locator('iframe')).toHaveCount(0)
    release()
    await expect(status).toHaveText('Stopped')
    await expect(page.locator('.detail')).toHaveText('The run was cancelled.')
    await notSolved(page)
  } finally {
    release()
  }
})
