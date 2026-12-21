import {expect, test, type Page} from '@playwright/test'

test.use({hasTouch: true})

const typeLabels = [
  'Client',
  'Load balancer',
  'API',
  'Service',
  'Worker',
  'Scheduler',
  'Database',
  'Cache',
  'Object store',
  'Queue',
  'Event bus',
  'External provider',
  'CDN',
  'Search index',
  'Event stream',
  'Read replica',
  'Geospatial index',
]

async function draftBytes(page: Page) {
  return page.locator('.library-bytes').textContent()
}

test('the library keeps the question list and provider notes off the draft', async ({page}) => {
  await page.goto('./#/system-design')
  const questions = page.locator('.design-list a')
  await expect(questions.first()).toBeVisible()
  const questionCount = await questions.count()
  expect(questionCount).toBeGreaterThan(0)
  await page.getByRole('link', {name: 'Component library', exact: true}).click()
  await expect(page).toHaveURL(/#\/system-design\/library$/)
  await expect(page.getByRole('heading', {level: 1, name: 'Component library'})).toBeVisible()
  await page.getByRole('link', {name: 'All questions', exact: true}).click()
  await expect(page).toHaveURL(/#\/system-design$/)
  await expect(page.locator('.design-list a')).toHaveCount(questionCount)
  await expect(page.locator('main details')).toHaveCount(0)

  await page.goto('./#/system-design/library')
  await expect(page.getByRole('heading', {level: 1, name: 'Component library'})).toBeVisible()
  for (const label of typeLabels) {
    await expect(page.getByRole('button', {name: `Add ${label}`, exact: true})).toBeVisible()
  }
  await expect(page.getByRole('button', {name: /^Add /})).toHaveCount(typeLabels.length)
  await expect(page.getByRole('button', {name: 'Add Outbox', exact: true})).toHaveCount(0)
  await expect(page.getByRole('button', {name: 'Add Dead letter', exact: true})).toHaveCount(0)
  await expect(page.getByRole('region', {name: 'Design'})).toContainText('Nothing added.')

  const traffic: string[] = []
  page.context().on('request', request => traffic.push(request.url()))
  const before = await draftBytes(page)
  expect(before).toContain('"nodes":[]')

  await page.getByRole('searchbox', {name: 'Search components'}).fill('Queue')
  await expect(page.getByRole('button', {name: 'Add Queue', exact: true})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Add Client', exact: true})).toHaveCount(0)

  await page.getByRole('button', {name: 'Queue information', exact: true}).click()
  const dialog = page.getByRole('dialog', {name: 'Queue'})
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('dead-letter')
  await expect(dialog).toContainText('not a new component type')
  await page.getByRole('button', {name: 'AWS', exact: true}).click()
  await expect(dialog.getByRole('link', {name: 'Amazon SQS', exact: true})).toBeVisible()
  await expect(dialog).toContainText('Consumers receive messages from a queue.')

  await page.getByRole('button', {name: 'Google Cloud', exact: true}).focus()
  await page.keyboard.press('Enter')
  await expect(dialog.getByRole('link', {name: 'Cloud Tasks', exact: true})).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', {name: 'Google Cloud', exact: true})).toBeFocused()
  await expect(dialog.getByRole('link', {name: 'Cloud Tasks', exact: true})).toHaveCount(0)

  await page.getByRole('button', {name: 'Azure', exact: true}).tap()
  await expect(dialog.getByRole('link', {name: 'Azure Service Bus queues', exact: true})).toBeVisible()
  await expect(dialog.getByRole('link', {name: 'Azure Queue Storage', exact: true})).toBeVisible()
  await page.getByRole('button', {name: 'Dismiss Azure', exact: true}).tap()
  await expect(page.getByRole('button', {name: 'Azure', exact: true})).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole('button', {name: 'Queue information', exact: true})).toBeFocused()
  await expect(page.getByRole('region', {name: 'Design'})).toContainText('Nothing added.')
  expect(await draftBytes(page)).toBe(before)
  expect(traffic).toEqual([])

  await page.getByRole('searchbox', {name: 'Search components'}).fill('Client')
  await page.getByRole('button', {name: 'Client information', exact: true}).click()
  const client = page.getByRole('dialog', {name: 'Client'})
  await page.getByRole('button', {name: 'AWS', exact: true}).click()
  await expect(client).toContainText('No direct equivalent.')
  await expect(client.getByRole('link')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await expect(client).toHaveCount(0)
  expect(await draftBytes(page)).toBe(before)
  expect(traffic).toEqual([])

  await page.getByRole('searchbox', {name: 'Search components'}).fill('Queue')
  await page.getByRole('button', {name: 'Queue information', exact: true}).click()
  await page.getByRole('button', {name: 'AWS', exact: true}).click()
  await page.context().route('https://docs.aws.amazon.com/**', route => {
    route.fulfill({status: 200, contentType: 'text/html', body: '<!doctype html><title>SQS</title>'})
  })
  const popupPromise = page.waitForEvent('popup')
  await page.getByRole('link', {name: 'Amazon SQS', exact: true}).click()
  const popup = await popupPromise
  await popup.waitForURL(/docs\.aws\.amazon\.com/)
  expect(traffic.some(url => url.includes('docs.aws.amazon.com'))).toBe(true)
  await popup.close()
  expect(await draftBytes(page)).toBe(before)

  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await page.getByRole('button', {name: 'Add Queue', exact: true}).click()
  const added = await draftBytes(page)
  expect(added).not.toBe(before)
  expect(added).toContain('"type":"queue"')
  expect(added).not.toContain('docs.aws')
  expect(added).not.toContain('No direct equivalent')
  await expect(page.getByRole('region', {name: 'Design'})).toContainText('Queue')

  await page.getByRole('link', {name: 'All questions', exact: true}).click()
  await expect(page.locator('.design-list a')).toHaveCount(questionCount)
})
