import {readFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {expect, test, type Page} from '@playwright/test'

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..')

test.describe.configure({timeout: 120000})

function referenceCount(): number {
  const file = JSON.parse(readFileSync(join(root, 'system-designs/15-rate-limiter/reference-design.json'), 'utf8')) as {nodes: unknown[]}
  return file.nodes.length
}

async function clearStudio(page: Page) {
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase('algo-dojo-studio')
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error ?? new Error('Could not clear studio storage.'))
    request.onblocked = () => reject(new Error('Studio storage is still open.'))
  }))
}

async function openDesign(page: Page, slug: string) {
  await page.goto(`./#/system-design/${slug}`)
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('main.studio')).toHaveAttribute('data-exercise', /.+/)
}

test('studios are offered across the bank and the rate limiter bundle opens its own workspace', async ({page}) => {
  const answers: string[] = []
  page.on('request', request => {
    if (request.url().includes('/system-designs/answers/')) answers.push(request.url())
  })
  await page.goto('./#/system-design/01-algoexpert')
  await expect(page.getByRole('heading', {level: 1})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toBeVisible()
  await page.goto('./#/system-design/17-authorization')
  await expect(page.getByRole('heading', {level: 1})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toBeVisible()

  await clearStudio(page)
  await openDesign(page, '15-rate-limiter')
  await expect(page.locator('main.studio')).toHaveAttribute('data-exercise', 'rate-limiter')
  await expect(page.getByRole('button', {name: 'Add API', exact: true})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Add Queue', exact: true})).toHaveCount(0)
  await expect(page.getByRole('region', {name: 'Practice'})).toContainText('What is the charging unit?')
  await expect(page.getByRole('region', {name: 'Practice'})).toContainText('90% of a tenant\'s traffic')
  await expect(page.getByRole('region', {name: 'Practice'})).not.toContainText('Which messages expire?')
  await expect(page.getByRole('region', {name: 'Capacity'})).toHaveCount(0)
  await expect(page.locator('[data-reference="open"]')).toHaveCount(0)
  await expect(page.locator('[data-clarifying="open"]')).toHaveCount(0)
  await expect(page.locator('[data-worked-review="open"]')).toHaveCount(0)
  expect(answers).toEqual([])

  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')
  const review = page.getByRole('region', {name: 'Review'})
  await review.getByRole('button', {name: 'Check structure', exact: true}).click()
  await expect(review.locator('[data-finding="shared-refill"]')).toHaveAttribute('data-finding-status', 'Gap')
  await expect(review.locator('[data-finding="shared-burst"]')).toHaveAttribute('data-finding-status', 'Gap')
  await expect(review.locator('[data-finding="admission-latency"]')).toHaveAttribute('data-finding-status', 'Discuss')
  await expect(review.locator('[data-finding="partition"]')).toHaveAttribute('data-finding-status', 'Discuss')
  await expect(review.locator('[data-finding="billing-cap"]')).toHaveAttribute('data-finding-status', 'Discuss')
  await expect(review.locator('[data-finding="delivery-urgent"]')).toHaveCount(0)

  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', {name: 'Download Mermaid', exact: true}).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('rate-limiter-diagram.txt')

  await page.getByRole('button', {name: 'Open reference diagram', exact: true}).click()
  const reference = page.getByRole('region', {name: 'Reference diagram'})
  await expect(reference).toHaveAttribute('data-nodes', String(referenceCount()))
  await expect(page.locator('.react-flow__node')).toHaveCount(1)

  await page.getByRole('button', {name: 'Show clarifying answers', exact: true}).click()
  await expect(page.getByRole('heading', {name: 'Clarifying answers', exact: true})).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Decision review', exact: true})).toHaveCount(0)
  expect(answers.some(url => url.includes('/15-rate-limiter.json'))).toBe(true)
  expect(answers.some(url => url.includes('/16-notifications.json'))).toBe(false)
})

test('switching cases keeps separate drafts, reviews, and exports', async ({page}) => {
  await page.goto('./#/system-design/15-rate-limiter')
  await page.reload()
  await clearStudio(page)
  await openDesign(page, '15-rate-limiter')
  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')
  await expect(page.locator('.studio-bytes')).toContainText('"exerciseId":"rate-limiter"')

  await openDesign(page, '16-notifications')
  await expect(page.locator('main.studio')).toHaveAttribute('data-exercise', 'notifications')
  await expect(page.locator('.react-flow__node')).toHaveCount(0)
  await expect(page.getByRole('region', {name: 'Capacity'})).toHaveAttribute('data-scenario', 'pending')
  await expect(page.getByRole('region', {name: 'Practice'})).toContainText('Which messages expire?')
  await page.getByRole('button', {name: 'Add Queue', exact: true}).click()
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')
  const notificationsReview = page.getByRole('region', {name: 'Review'})
  await notificationsReview.getByRole('button', {name: 'Check structure', exact: true}).click()
  await expect(notificationsReview.locator('[data-finding="delivery-urgent"]')).toBeVisible()
  await expect(notificationsReview.locator('[data-finding="shared-refill"]')).toHaveCount(0)
  const notificationsDownload = page.waitForEvent('download')
  await page.getByRole('button', {name: 'Download Mermaid', exact: true}).click()
  expect((await notificationsDownload).suggestedFilename()).toBe('notifications-diagram.txt')

  await openDesign(page, '15-rate-limiter')
  await expect(page.locator('main.studio')).toHaveAttribute('data-exercise', 'rate-limiter')
  await expect(page.locator('.react-flow__node')).toHaveCount(1)
  await expect(page.locator('.studio-bytes')).toContainText('"type":"api"')
  await expect(page.locator('.studio-bytes')).not.toContainText('"type":"queue"')
  await expect(page.getByRole('region', {name: 'Capacity'})).toHaveCount(0)

  await openDesign(page, '16-notifications')
  await expect(page.locator('.react-flow__node')).toHaveCount(1)
  await expect(page.locator('.studio-bytes')).toContainText('"type":"queue"')
})
