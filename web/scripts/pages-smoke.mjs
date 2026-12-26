// Use an isolated profile, never a learner's local storage or drafts.
import {waitForRevision, assetStage, ignoredRequestFailure} from './pages-monitor.mjs'
import {appendFileSync, readFileSync} from 'node:fs'
import {chromium, expect} from '@playwright/test'

const site = new URL(process.argv[2])
if (!site.pathname.endsWith('/')) throw new Error('The site base must end in /')
const revision = process.argv[3]
if (site.protocol !== 'https:' && !(site.protocol === 'http:' && ['localhost','127.0.0.1','[::1]'].includes(site.hostname))) {
  throw Error('Published probes require HTTPS')
}
if (site.username || site.password || site.search || site.hash) throw Error('Use a clean deployment URL')
function report(line) {
  console.log(line)
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, line + '\n\n')
}
report('Checking ' + site.href + ' at ' + (revision ?? 'unversioned preview'))
let stage = 'Deployment revision'
let start = Date.now()
let failedAsset
let failedDetail = ''
function advance(next) {
  report(stage + ' passed in ' + (Date.now() - start) + ' ms')
  stage = next
  start = Date.now()
}
async function probe() {
  let browser
  try {
    if (revision) await waitForRevision(site, revision)
    else stage = 'Preview setup'
    advance('Browser reload')
    browser = await chromium.launch()
    const page = await browser.newPage()
    page.on('requestfailed', request => {
      const reason = request.failure()?.errorText ?? ''
      if (ignoredRequestFailure(reason, request.url(), site.origin)) return
      if (failedAsset) return
      failedAsset = assetStage(request.url())
      failedDetail = reason + ' ' + request.url()
    })
    const button = name => page.getByRole('button', {name, exact: true})
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', response => {
      if (response.status() < 400) return
      const path = new URL(response.url()).pathname
      // Pages serves 404.html for /kata/:slug and keeps the 404 status. The shell still runs.
      if (response.status() === 404 && response.request().resourceType() === 'document' && /\/kata\/[^/]+$/.test(path)) return
      failedAsset ??= assetStage(response.url())
      errors.push(response.status() + ' ' + path)
    })
    const kata = new URL('kata/phrase-palindrome', site)
    await page.goto(kata.href)
    await page.reload()
    if (revision) {
      expect(page.url()).toBe(kata.href)
      expect(await page.locator('meta[name="algo-ninja-revision"]').getAttribute('content', {timeout: 3000})).toBe(revision)
    }
    advance('Editor startup')
    await expect(page.getByLabel('Code editor')).toBeVisible({timeout: 20000})
    for (const [label, ext] of [['JavaScript', 'js'], ['Python', 'py']]) {
      advance(label)
      await button(label).click()
      const fixture = new URL('../fixtures/pass.' + ext + '.txt', import.meta.url)
      await page.getByLabel('Code editor').fill(readFileSync(fixture, 'utf8'))
      await page.locator('.run').click()
      await expect(page.getByRole('status')).toHaveText('Passed · 10/10', {timeout: 35000})
      console.log(label, 'passed 10/10')
    }
    advance('Progress availability')
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(site.hostname)
    const expectProgress = process.env.DOJO_FEATURE_progress === 'true' ||
      (local && process.env.DOJO_PROFILE !== 'production' && process.env.DOJO_FEATURE_progress !== 'false')
    await page.goto(new URL('progress', site).href)
    if (expectProgress) {
      await expect(page.locator('.progress-stats dd').first()).toContainText('1 /')
    } else {
      await expect(page).toHaveURL(/\/kata\/phrase-palindrome$/)
      await expect(page.locator(`a[href="${new URL('progress', site).pathname}"]`)).toHaveCount(0)
    }
    advance('Studio availability')
    await page.goto(new URL('system-design/03-typeahead', site).href)
    await page.reload()
    const expectDesign = process.env.DOJO_FEATURE_systemDesign === 'true' ||
      (local && process.env.DOJO_PROFILE !== 'production' && process.env.DOJO_FEATURE_systemDesign !== 'false')
    if (!expectDesign) {
      await expect(page).toHaveURL(/\/kata\/phrase-palindrome$/)
      await expect(page.getByLabel('Code editor')).toBeVisible()
      await expect(page.locator('a[href*="/system-design"]')).toHaveCount(0)
      if (!expectProgress) await expect(button('Menu')).toHaveCount(0)
      for (const route of ['system-design', 'system-design/library', 'system-design/page/intro']) {
        await page.goto(new URL(route, site).href)
        await expect(page).toHaveURL(/\/kata\/phrase-palindrome$/)
      }
      console.log('System design hidden and deep links redirected')
    } else {
      await button('Build design').click()
      await button('Add API').click()
      await expect(page.locator('.studio-node')).toHaveCount(1)
      await button('Check structure').click()
      await expect(page.locator('.studio-review')).toHaveAttribute('data-review', 'current')
      await expect(page.locator('[data-finding]').first()).toBeVisible()
      console.log('Studio deep link, editing and review passed')
    }
    expect(errors).toEqual([])
  } finally {
    await browser?.close()
  }
}

try {
  await probe()
  if (failedAsset) throw Error(failedAsset + ' request failed: ' + failedDetail)
  advance('Done')
} catch (error) {
  report((failedAsset ?? stage) + ' failed during ' + stage + ' after ' + (Date.now() - start) + ' ms')
  throw error
}
