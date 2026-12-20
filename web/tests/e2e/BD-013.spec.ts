import {expect, test, type Page} from '@playwright/test'

type DesignIndex = {questions: {slug: string, title: string}[]}

async function designIndex(page: Page): Promise<DesignIndex> {
  const response = await page.request.get('./system-designs/index.json')
  expect(response.ok()).toBe(true)
  return response.json() as Promise<DesignIndex>
}

test('a question opens directly and the answer stays closed', async ({page}) => {
  const seen: string[] = []
  page.on('request', request => seen.push(request.url()))
  const index = await designIndex(page)
  const first = index.questions[0]
  const second = index.questions[1]
  expect(first.slug).toBe('01-algoexpert')
  await page.goto(`./#/system-design/${first.slug}`)
  await expect(page.getByRole('heading', {level: 1, name: first.title})).toBeVisible()
  await expect(page.getByRole('link', {name: 'System design', exact: true})).toHaveAttribute('aria-current', 'page')
  const details = page.locator('main details')
  await expect(details).toHaveCount(1)
  await expect(details).toHaveJSProperty('open', false)
  await expect(details).not.toHaveAttribute('open')
  await expect(page.getByLabel('Code editor')).toHaveCount(0)
  await expect(page.locator('iframe')).toHaveCount(0)
  expect(page.workers()).toHaveLength(0)
  expect(page.frames()).toHaveLength(1)
  expect(seen.some(url => /\/answers\/|pyodide|python_stdlib|\.wasm|\/runtime\//.test(url))).toBe(false)

  await page.locator('main details > summary').focus()
  await page.keyboard.press('Enter')
  await expect(details).toHaveJSProperty('open', true)
  await expect.poll(() => seen.some(url => url.includes(`/system-designs/answers/${first.slug}.json`))).toBe(true)
  const opened = seen.filter(url => url.includes('/system-designs/answers/')).length

  await page.reload()
  await expect(page.locator('main details')).toHaveJSProperty('open', false)
  await expect(page.locator('main details')).not.toHaveAttribute('open')
  expect(seen.filter(url => url.includes('/system-designs/answers/')).length).toBe(opened)
  expect(seen.some(url => /pyodide|python_stdlib|\.wasm|\/runtime\//.test(url))).toBe(false)
  expect(page.workers()).toHaveLength(0)

  await page.getByRole('link', {name: 'principles', exact: true}).click()
  await expect(page).toHaveURL(/#\/system-design\/page\/principles$/)
  await expect(page.getByRole('heading', {level: 1, name: 'Principles'})).toBeVisible()
  await expect(page.locator('main details')).toHaveCount(0)

  await page.goto(`./#/system-design/${first.slug}`)
  await page.getByRole('link', {name: 'worked review'}).click()
  await expect(page.locator('main details')).toHaveJSProperty('open', true)
  await expect(page).toHaveURL(new RegExp(`#/system-design/${first.slug}$`))

  await page.goto(`./#/system-design/${second.slug}`)
  await expect(page.locator('main details')).toHaveJSProperty('open', false)
  await expect(page.locator('main details')).not.toHaveAttribute('open')
  await page.locator('main details').evaluate(element => { element.dataset.mark = 'kept' })
  await page.goto(`./#/system-design/${first.slug}`)
  await expect(page.locator('main details')).not.toHaveAttribute('data-mark', 'kept')
  await expect(page.locator('main details')).toHaveJSProperty('open', false)

  await page.goto('./#/system-design')
  await expect(page.getByRole('heading', {level: 1, name: 'System design'})).toBeVisible()
  await expect(page.locator('.design-list a')).toHaveCount(index.questions.length)
  await expect(page.locator('main details')).toHaveCount(0)
  await page.locator('.design-list a').first().click()
  await expect(page).toHaveURL(new RegExp(`#/system-design/${first.slug}$`))
  await expect(page.locator('main details')).toHaveJSProperty('open', false)
})

test('a markup fixture cannot execute a script', async ({page}) => {
  let dialog = false
  page.on('dialog', dialogBox => {
    dialog = true
    dialogBox.dismiss()
  })
  await page.addInitScript(() => { (window as unknown as {__ran: number}).__ran = 0 })
  await page.route('**/system-designs/questions/*.json', route => {
    route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({
        markdown: [
          '<script>window.__ran = 1</script>',
          '',
          '<img src="x" onerror="window.__ran = 1">',
          '',
          '[go](javascript:alert(1))',
        ].join('\n'),
      }),
    })
  })
  const index = await designIndex(page)
  await page.goto(`./#/system-design/${index.questions[0].slug}`)
  await expect(page.getByRole('heading', {level: 1, name: index.questions[0].title})).toBeVisible()
  await expect(page.getByText('<script>window.__ran = 1</script>')).toBeVisible()
  await expect(page.locator('main script, main img')).toHaveCount(0)
  await expect(page.locator('main a[href^="javascript:"]')).toHaveCount(0)
  expect(await page.evaluate(() => (window as unknown as {__ran: number}).__ran)).toBe(0)
  expect(dialog).toBe(false)
})
