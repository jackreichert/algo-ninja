import {expect, test, type Page} from '@playwright/test'

const jsDraft = `export function phrasePalindrome(text) {
  console.log("arg", text)
  if (text === "loop") while (true) {}
  if (text === "boom") throw new Error("boom")
  return text
}
`

const pyDraft = `def phrase_palindrome(text):
    print("arg", text, flush=True)
    if text == "loop":
        while True:
            pass
    if text == "boom":
        raise ValueError("boom")
    return text
`

function bytes(value: string) {
  return new TextEncoder().encode(value).byteLength
}

async function stored(page: Page) {
  return page.evaluate(() => localStorage.getItem('algo-dojo:v1') ?? '')
}

async function expectSame(page: Page, before: string) {
  const after = await stored(page)
  expect(after).toBe(before)
  expect(bytes(after)).toBe(bytes(before))
}

function argCalls(text: string) {
  return text.split('arg ').length - 1
}

async function consoleOutput(page: Page) {
  await page.getByRole('button', {name: /^Console/}).click()
  return page.locator('.console')
}

test('kata 01 runs one javascript example without grading or saving progress', async ({page}) => {
  await page.goto('./')
  const editor = page.getByLabel('Code editor')
  const status = page.getByRole('status')
  const args = page.getByLabel('Example arguments')
  const example = page.getByRole('button', {name: 'Run example'})
  await expect(example).toBeEnabled()
  await expect(page.locator('.example-note')).toHaveCount(0)
  await expect(page.locator('.run')).toHaveText(/Run tests/)
  await expect(args).toHaveValue('["A man, a plan, a canal: Panama"]')

  await page.getByRole('button', {name: 'Case 2'}).click()
  await expect(status).toHaveText('Ready')
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(args).toHaveValue('["race a car"]')
  await args.focus()
  await page.keyboard.insertText(' ')
  await page.keyboard.press('Control+Enter')
  await expect(status).toHaveText('Ready')
  await expect(page.locator('iframe')).toHaveCount(0)
  await editor.focus()
  await page.keyboard.press('Control+A')
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', {name: /^Case 1,/}).click()
  await expect(args).toHaveValue('["A man, a plan, a canal: Panama"]')
  await expect(status).toHaveText('Ready')

  await editor.fill(jsDraft)
  await page.getByRole('button', {name: 'Next hint', exact: true}).click()
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  const before = await stored(page)

  await example.click()
  await expect(status).toHaveText('Example')
  await expect(page.locator('.detail')).toContainText('does not change progress')
  await expect(page.locator('[data-phase="Passed"]')).toHaveCount(0)
  await expect(page.locator('[data-phase="Failed"]')).toHaveCount(0)
  await expect(page.locator('.result')).toHaveCount(0)
  const published = await consoleOutput(page)
  await expect(published).toContainText('example · expected')
  await expect(published).toContainText('True')
  await expect(published).not.toContainText('observed')
  expect(argCalls(await published.innerText())).toBe(1)
  await expect(page.locator('iframe')).toHaveCount(0)
  await expectSame(page, before)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await args.fill('["while (true) {}"]')
  await expect(page.locator('.tray .comparison')).not.toContainText('Expected')
  await expect(status).toHaveText('Example')
  await expect(page.locator('iframe')).toHaveCount(0)
  await example.click()
  await expect(status).toHaveText('Example')
  const custom = await consoleOutput(page)
  await expect(custom).toContainText('observed')
  await expect(custom).toContainText('while (true) {}')
  await expect(custom).not.toContainText('example · expected')
  expect(argCalls(await custom.innerText())).toBe(1)
  await expect(page.locator('.result')).toHaveCount(0)
  await expectSame(page, before)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await args.fill('while (true) {}')
  await example.click()
  await expect(status).toHaveText('Example input')
  await expect(page.locator('.run-error')).toContainText('JSON array')
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.locator('.diagnostic')).toHaveCount(0)
  await args.fill('"while (true) {}"')
  await example.click()
  await expect(status).toHaveText('Example input')
  await expect(page.locator('iframe')).toHaveCount(0)
  await args.fill('["a","b"]')
  await example.click()
  await expect(page.locator('.run-error')).toContainText('1 argument')
  await args.fill('[1]')
  await example.click()
  await expect(page.locator('.run-error')).toContainText('must be a string')
  await expectSame(page, before)

  await args.fill('["boom"]')
  await example.click()
  await expect(status).toHaveText('Run error')
  await expect(page.locator('.run-error')).toContainText('boom')
  await expect(page.locator('.result')).toHaveCount(0)
  await expect(page.locator('.diagnostic')).toHaveCount(0)
  await expectSame(page, before)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await args.fill('["loop"]')
  await example.click()
  await expect(status).toHaveText('Running')
  await expect(page.locator('.detail')).toHaveText('Running one example.')
  await expect(page.locator('iframe')).toHaveCount(1)
  await page.locator('.run').click()
  await expect(status).toHaveText('Stopped')
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.locator('.run')).toHaveText(/Run tests/)
  await page.getByRole('button', {name: 'Test cases'}).click()
  await args.fill('["again"]')
  await example.click()
  await expect(status).toHaveText('Example')
  await expect(await consoleOutput(page)).toContainText('observed')
  await expect(await consoleOutput(page)).toContainText('again')
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.locator('[data-hint]')).toHaveCount(1)
  await expectSame(page, before)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await args.fill('["loop"]')
  await example.click()
  await expect(status).toHaveText('Running')
  await page.getByRole('button', {name: 'Python'}).click()
  await expect(status).toHaveText('Ready')
  await expect(page.locator('iframe')).toHaveCount(0)
  await expectSame(page, before)
})

test('a solved javascript sheet stays solved after an example', async ({page}) => {
  const solvedAt = '2026-12-19T00:00:00+00:00'
  await page.goto('./')
  await page.evaluate(({draft, solvedAt}) => {
    localStorage.setItem('algo-dojo:v1', JSON.stringify({
      version: 1,
      katas: {
        '01': {
          drafts: {js: draft},
          progress: {js: {passed: true, solves: 1, solvedAt}},
        },
      },
      hints: {'01': 2},
      archives: [{
        kata: '01', lang: 'js', at: solvedAt, source: 'archived sheet\n', passed: true, hints: 1,
      }],
      drill: {
        session: null,
        rounds: [{
          kata_ids: ['01'],
          started_at: solvedAt,
          elapsed_minutes: 4,
          budget_minutes: null,
          timed: false,
          lang: 'js',
          results: [{kata_id: '01', outcome: 'failed'}],
        }],
      },
    }))
  }, {draft: jsDraft, solvedAt})
  await page.reload()
  await expect(page.getByLabel('Code editor')).toHaveValue(jsDraft)
  await expect(page.getByText('Hint 2 of 3')).toBeVisible()
  await expect(page.getByRole('region', {name: 'Follow-ups'})).toBeVisible()
  await expect(page.getByRole('region', {name: 'Archived attempts'})).toBeVisible()
  const before = await stored(page)

  await page.getByRole('button', {name: 'Run example'}).click()
  await expect(page.getByRole('status')).toHaveText('Example')
  await expect(await consoleOutput(page)).toContainText('example · expected')
  await expect(page.locator('.result')).toHaveCount(0)
  await expect(page.getByRole('region', {name: 'Follow-ups'})).toBeVisible()
  await expect(page.getByText('Hint 2 of 3')).toBeVisible()

  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('["boom"]')
  await page.getByRole('button', {name: 'Run example'}).click()
  await expect(page.getByRole('status')).toHaveText('Run error')
  await expect(page.locator('.run-error')).toContainText('boom')
  await expect(page.locator('.diagnostic')).toHaveCount(0)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('["loop"]')
  await page.getByRole('button', {name: 'Run example'}).click()
  await expect(page.getByRole('status')).toHaveText('Running')
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Stopped')
  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('["later"]')
  await page.getByRole('button', {name: 'Run example'}).click()
  await expect(page.getByRole('status')).toHaveText('Example')
  await expect(await consoleOutput(page)).toContainText('observed')

  await expect(page.getByRole('region', {name: 'Follow-ups'})).toBeVisible()
  await expect(page.getByRole('region', {name: 'Archived attempts'})).toBeVisible()
  await expect(page.getByText('Hint 2 of 3')).toBeVisible()
  await page.getByRole('button', {name: /Browse/}).click()
  const row = page.getByRole('dialog', {name: 'Kata catalog'}).getByRole('link', {name: /Phrase palindrome/})
  await expect(row).toContainText('JS ✓ Solved')
  await expect(row).toContainText('PY Open')
  const js = row.locator('[data-sheet="js"]')
  const when = js.locator('.solved-when')
  await expect(when).toHaveText('Solved 19 Dec 2026, 00:00 UTC')
  expect((await when.boundingBox())!.width).toBeLessThan(5)
  await js.hover()
  expect((await when.boundingBox())!.width).toBeGreaterThan(80)
  await expect(row.locator('[data-sheet="py"] .solved-when')).toHaveCount(0)
  await expectSame(page, before)
})

test('kata 01 runs one python example and can stop and retry', async ({page}) => {
  test.setTimeout(180_000)
  await page.goto('./')
  await page.getByRole('button', {name: 'Python'}).click()
  const editor = page.getByLabel('Code editor')
  const status = page.getByRole('status')
  await editor.fill(pyDraft)
  await expect(page.locator('[data-save="saved"]')).toBeVisible()
  const before = await stored(page)
  const example = page.getByRole('button', {name: 'Run example'})
  await expect(page.getByLabel('Example arguments')).toHaveValue('["A man, a plan, a canal: Panama"]')

  await example.click()
  await expect(status).toHaveText('Example', {timeout: 30_000})
  const published = await consoleOutput(page)
  await expect(published).toContainText('example · expected')
  await expect(published).toContainText('True')
  await expect(published).not.toContainText('observed')
  expect(argCalls(await published.innerText())).toBe(1)
  await expect(page.locator('.result')).toHaveCount(0)
  await expect(page.locator('iframe')).toHaveCount(0)
  await expectSame(page, before)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('["while True: pass"]')
  await expect(page.locator('.tray .comparison')).not.toContainText('Expected')
  await example.click()
  await expect(status).toHaveText('Example', {timeout: 30_000})
  const custom = await consoleOutput(page)
  await expect(custom).toContainText('observed')
  await expect(custom).toContainText('while True: pass')
  await expect(custom).not.toContainText('example · expected')
  expect(argCalls(await custom.innerText())).toBe(1)
  await expectSame(page, before)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('["boom"]')
  await example.click()
  await expect(status).toHaveText('Run error', {timeout: 30_000})
  await expect(page.locator('.run-error')).toContainText('boom')
  await expect(page.locator('.result')).toHaveCount(0)
  await expect(page.locator('.diagnostic')).toHaveCount(0)
  await expectSame(page, before)

  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('["loop"]')
  await example.click()
  await expect(status).toHaveText('Running', {timeout: 30_000})
  await expect(page.locator('iframe')).toHaveCount(1)
  await page.locator('.run').click()
  await expect(status).toHaveText('Stopped')
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('["later"]')
  await example.click()
  await expect(status).toHaveText('Example', {timeout: 30_000})
  await expect(await consoleOutput(page)).toContainText('observed')
  await expect(await consoleOutput(page)).toContainText('later')
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.getByText('Hint 1 of 3')).toHaveCount(0)
  await expectSame(page, before)
})

test('classes retain full tests and list functions support examples', async ({page}) => {
  await page.goto('./kata/plain-stack')
  await expect(page.getByRole('heading', {level: 1, name: 'Plain stack'})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Run example'})).toBeDisabled()
  await expect(page.locator('.example-note')).toContainText('class or custom value')
  await expect(page.locator('.example-note')).toContainText('Run tests')
  const editor = page.getByLabel('Code editor')
  await editor.fill('while (true) {}\n')
  const before = await stored(page)
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Running')
  await expect(page.locator('.detail')).toHaveText('Running tests.')
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Stopped')
  await expectSame(page, before)

  await page.goto('./kata/bubble-sort')
  await expect(page.getByRole('heading', {level: 1, name: 'Bubble sort'})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Run example'})).toBeEnabled()
  await page.getByLabel('Example arguments').fill('[[3,1,2]]')
  await page.getByLabel('Code editor').fill('export function bubbleSort(values) { return values.length }')
  await page.getByRole('button', {name: 'Run example'}).click()
  await expect(page.getByRole('status')).toHaveText('Example')
  await expect(await consoleOutput(page)).toContainText('observed  3')
  await page.getByRole('button', {name: 'Python'}).click()
  await page.getByLabel('Code editor').fill('def bubble_sort(values):\n    return len(values)')
  await page.getByRole('button', {name: 'Test cases'}).click()
  await page.getByLabel('Example arguments').fill('[[3,1,2]]')
  await page.getByRole('button', {name: 'Run example'}).click()
  await expect(page.getByRole('status')).toHaveText('Example')
  await expect(await consoleOutput(page)).toContainText('observed  3')
  await expect(page.locator('.run')).toBeEnabled()
  await expect(page.locator('.run')).toHaveText(/Run tests/)
})
