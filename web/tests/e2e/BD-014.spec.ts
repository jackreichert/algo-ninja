import {readFileSync} from 'node:fs'
import {expect, test, type Page} from '@playwright/test'

async function confirmRedo(page: Page) {
  await page.getByRole('button', {name: 'Redo', exact: true}).click()
  const dialog = page.getByRole('dialog', {name: 'Redo this sheet'})
  await expect(dialog).toContainText('The current sheet will be archived and the stub restored.')
  await dialog.getByRole('button', {name: 'Archive and restore'}).click()
}

async function studioNames(page: Page): Promise<string[] | null> {
  return page.evaluate(async () => {
    if (typeof indexedDB.databases !== 'function') return null
    const found = await indexedDB.databases()
    return found.map(db => db.name ?? '').filter(name => name === 'algo-dojo-studio')
  })
}

test('empty storage, hint, untimed drill, redo, closed question, refused backup', async ({page}) => {
  test.setTimeout(90_000)
  const answers: string[] = []
  page.on('request', request => {
    if (request.url().includes('/system-designs/answers/')) answers.push(request.url())
  })
  let asked = false
  page.on('dialog', dialog => {
    asked = true
    dialog.dismiss()
  })

  await page.goto('./')
  await expect(page.getByRole('heading', {level: 1, name: 'Phrase palindrome'})).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBeNull()
  const before = await studioNames(page)
  if (before !== null) expect(before).toEqual([])

  await page.getByRole('button', {name: 'Next hint', exact: true}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)

  const editor = page.getByLabel('Code editor')
  const stub = await editor.inputValue()
  const draft = `${stub}\n// still open\n`
  await editor.fill(draft)
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')

  await page.getByRole('button', {name: 'Logging demo', exact: true}).click()
  await expect(page.getByText('Logging demo. Separate from your worksheet.')).toBeVisible()
  await page.getByRole('button', {name: 'Run example'}).click()
  await expect(page.getByRole('status')).toHaveText(/^Example/)
  await expect(page.locator('.detail')).toHaveText('One call finished. This does not change progress.')
  await page.getByRole('button', {name: 'My worksheet', exact: true}).click()
  await expect(editor).toHaveValue(draft)
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1') ?? '')).not.toContain('"passed": true')

  await page.getByRole('link', {name: 'Drills', exact: true}).click()
  await expect(page.getByRole('heading', {level: 1, name: 'Drills'})).toBeVisible()
  await page.getByRole('group', {name: 'Drill language'}).getByRole('button', {name: 'JavaScript'}).click()
  await page.getByRole('checkbox', {name: 'Timed'}).uncheck()
  await page.locator('main.drill-session select').first().selectOption('01')
  await page.getByRole('button', {name: 'Start drill'}).click()
  const timer = page.getByRole('timer', {name: 'Drill timer'})
  await expect(timer).toHaveAttribute('data-state', 'untimed')
  const open = page.getByRole('region', {name: 'Open drill'})
  await expect(open).toContainText('untimed')
  await expect(open).toContainText('01')
  await expect(page.getByRole('button', {name: 'Grade drill'})).toBeVisible()

  await page.getByRole('link', {name: 'Practice', exact: true}).click()
  await expect(editor).toHaveValue(draft)
  await expect(timer).toHaveAttribute('data-state', 'untimed')
  await confirmRedo(page)
  await expect(editor).toHaveValue(stub)
  await expect(page.locator('[data-hint]')).toHaveCount(0)
  const archived = page.getByRole('region', {name: 'Archived attempts'})
  await expect(archived.locator('li')).toHaveCount(1)
  await expect(archived.locator('li').first()).toContainText('1 hint')
  await expect(archived.locator('li').first()).not.toContainText('min')
  await archived.locator('summary').click()
  await expect(archived.locator('pre')).toHaveText(draft)

  const kept = `${stub}// kept after redo\n`
  await editor.fill(kept)
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')

  await page.getByRole('link', {name: 'System design', exact: true}).click()
  await expect(page.getByRole('heading', {level: 1, name: 'System design'})).toBeVisible()
  await page.locator('.design-list a').first().click()
  await expect(page.getByRole('heading', {level: 1})).toBeVisible()
  const details = page.locator('main details')
  await expect(details).toHaveCount(1)
  await expect(details).toHaveJSProperty('open', false)
  await expect(details).not.toHaveAttribute('open')
  await expect(page.getByText('Answers', {exact: true})).toBeVisible()
  expect(answers).toEqual([])

  await page.getByRole('link', {name: 'Practice', exact: true}).click()
  await expect(editor).toHaveValue(kept)
  await page.locator('input[type="file"]').setInputFiles({
    name: 'future.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"version":99,"katas":{}}'),
  })
  await expect(page.getByText('That backup was not used.')).toBeVisible()
  await expect(editor).toHaveValue(kept)
  await expect(archived.locator('pre')).toHaveText(draft)
  expect(asked).toBe(false)
  const stored = await page.evaluate(() => localStorage.getItem('algo-dojo:v1') ?? '')
  expect(stored).toContain('"version": 1')
  expect(stored).not.toContain('"version": 99')
  expect(stored).not.toContain('"version":99')
  expect(stored).toContain('kept after redo')
  expect(stored).toContain('still open')
  const after = await studioNames(page)
  if (after !== null) expect(after).toEqual([])
})

test('both language solves, timed grade and archive survive a clean-profile restore', async ({page, browser}) => {
  await page.goto('./#phrase-palindrome')
  for (const lang of ['js', 'py']) {
    await page.getByRole('button', {name: lang === 'js' ? 'JavaScript' : 'Python'}).click()
    await page.getByLabel('Code editor').fill(readFileSync('fixtures/pass.' + lang + '.txt', 'utf8'))
    await page.locator('.run').click()
    await expect(page.locator('.summary [role=status]')).toHaveText('Passed · 10/10')
  }
  await page.getByRole('link', {name: 'Drills', exact: true}).click()
  await page.getByRole('group', {name: 'Drill language'}).getByRole('button', {name: 'Python'}).click()
  await page.getByRole('checkbox', {name: 'Timed'}).check()
  await page.locator('main.drill-session select').first().selectOption('01')
  await page.getByRole('button', {name: 'Start drill'}).click()
  await page.getByRole('button', {name: 'Grade drill'}).click()
  await expect(page.getByRole('region', {name: 'Drill rounds'})).toContainText('01 passed')
  await page.getByRole('link', {name: 'Practice', exact: true}).click()
  await page.getByRole('button', {name: 'Python'}).click()
  await confirmRedo(page)
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('algo-dojo:v1')!))
  expect(saved.katas['01'].progress.js.passed).toBe(true)
  expect(saved.katas['01'].progress.py.solves).toBe(1)
  expect(saved.archives[0].minutes).toBeGreaterThanOrEqual(0)
  const download = page.waitForEvent('download')
  await page.getByRole('button', {name: 'Download backup'}).click()
  const file = await (await download).path()
  const clean = await browser.newPage()
  try {
    await clean.goto(page.url())
    await expect(clean.getByLabel('Code editor')).toBeVisible()
    expect(await clean.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBeNull()
    await clean.locator('input[type=file]').setInputFiles(file)
    await expect(clean.locator('[data-save=saved]')).toBeVisible()
    await clean.reload()
    await expect(clean.getByLabel('Code editor')).toHaveValue(saved.katas['01'].drafts.js)
    expect(await clean.evaluate(() => JSON.parse(localStorage.getItem('algo-dojo:v1')!))).toEqual(saved)
  } finally {
    await clean.close()
  }
})
