// REL-003. Exercise a real browser cache with a fixed, loopback-only HTTP policy.
// Never route/intercept requests with Playwright: that disables the cache.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {gzipSync} from 'node:zlib'
import {chromium, expect} from '@playwright/test'

const html = readFileSync('dist/index.html', 'utf8')
const [, base, entry] = html.match(/src="([^"]*\/)(assets\/index-[\w-]+\.js)"/)
const manifest = JSON.parse(readFileSync('src/pyodide-manifest.json'))
const runtime = new Set(manifest.assets.map(({name}) => 'runtime/' + name))
const types = {
  json: 'application/json', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', html: 'text/html',
}

// Prime an old entry at a different hashed URL, keeping the same course.
// A later navigation gets the unmodified HTML and JS from dist.
let previous = true
const oldEntry = 'assets/index-previous.js'
const responses = new Map()
const requests = []
function asset(path) {
  if (runtime.has(path)) return readFileSync('node_modules/pyodide/' + path.slice('runtime/'.length))
  if (path === 'index.html') return previous ? html.replace(entry, oldEntry) : html
  if (path === oldEntry) return readFileSync('dist/' + entry, 'utf8') + '\nwindow.previousEntry = true'
  if (path === 'guide/phrase-palindrome.json' || /^(?:assets|art)\/[\w.-]+$|^(js|py)\.html$/.test(path)) return readFileSync('dist/' + path)
  throw new Error('Unexpected path: ' + path)
}

const server = createServer((req, res) => {
  const path = req.url.startsWith(base) ? req.url.slice(base.length) || 'index.html' : ''
  try {
    const key = path === 'index.html' && previous ? 'old-html' : path
    if (!responses.has(key)) responses.set(key, gzipSync(asset(path)))
    const body = responses.get(key)
    requests.push({path, bytes:body.length})
    res.writeHead(200, {
      'Content-Type': types[path.split('.').pop()] ?? 'application/octet-stream',
      'Content-Encoding':'gzip',
      'Content-Length':body.length,
      'Cache-Control':path.startsWith('assets/') ? 'public,max-age=31536000,immutable' : 'no-store',
    })
    res.end(body)
  } catch {
    requests.push({path, bytes:0})
    res.writeHead(404).end()
  }
})

const browser = await chromium.launch()
const rows = []
async function visit(label, page, site) {
  const begin = performance.now()
  // The hash stays on this request. The app rewrites it to /kata/:slug without a second fetch.
  await page.goto(site + '#phrase-palindrome')
  const editor = page.getByLabel('Code editor')
  await expect(editor).toBeEditable({timeout:15000})
  const editorMs = Math.round(performance.now() - begin)
  assert.equal(await page.evaluate(() => window.previousEntry === true), previous)
  const measure = (phase, extra) => {
    const batch = requests.splice(0)
    assert.ok(batch.every(item => item.bytes > 0), JSON.stringify(batch))
    rows.push({visit:label, phase, gzipBytes:batch.reduce((n,item) => n + item.bytes, 0), ...extra})
    return batch.map(item => item.path)
  }
  const initial = measure('editor', {editorMs})
  assert.ok(initial.includes('index.html'))
  assert.ok(initial.every(path => path === 'index.html' || path.startsWith('assets/') || path.startsWith('art/')))
  if (label === 'cold') assert.ok(initial.includes(oldEntry))
  else assert.ok(!initial.some(path => path.startsWith('assets/course-')), 'Unchanged course downloaded again')
  if (!previous) assert.ok(initial.includes(entry) && !initial.includes(oldEntry))
  for (const [language, ext] of [['JavaScript','js'], ['Python','py']]) {
    await page.getByRole('button', {name:language, exact:true}).click()
    await editor.fill(readFileSync('fixtures/pass.' + ext + '.txt', 'utf8'))
    await page.locator('.run').click()
    await expect(page.getByRole('status')).toHaveText('Passed · 10/10', {timeout:35000})
    await expect(page.getByRole('region', {name:'Follow-ups'})).toBeVisible()
    const summary = await page.locator('.summary').innerText()
    const [,startup,run] = summary.match(/(\d+) ms startup · (\d+) ms run/)
    const paths = measure(language, {startupMs:Number(startup), runMs:Number(run)})
    const assets = paths.filter(path => runtime.has(path))
    assert.deepEqual(new Set(assets), ext === 'py' ? runtime : new Set())
    assert.ok(paths.includes(ext + '.html'))
  }
  // Same unsolved state on each visit, retaining the browser HTTP cache.
  await page.evaluate(() => localStorage.removeItem('algo-dojo:v1'))
}

try {
  await new Promise((resolve,reject) => server.once('error',reject).listen(4233,'127.0.0.1',resolve))
  const site = 'http://127.0.0.1:4233' + base
  const page = await browser.newPage()
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', {
    offline:false, latency:80, downloadThroughput:10_000_000 / 8, uploadThroughput:2_000_000 / 8,
  })
  const forbidden = []
  page.on('request', request => {
    if (/formatter\.worker|ruff|standalone-|estree-|babel-|studio-canvas|\.lesson\.json|\.walkthrough\.json|\.wasm/.test(request.url())
        && !request.url().startsWith(site + 'runtime/')) forbidden.push(request.url())
  })
  console.log('Chromium', browser.version(), site)
  await visit('cold',page,site)
  await page.goto('about:blank')
  await visit('warm',page,site)
  previous = false
  await page.goto('about:blank')
  await visit('updated',page,site)
  console.table(rows)
  assert.deepEqual(forbidden, [])
  for (const row of rows) {
    const bytes = row.phase === 'editor'
      ? {cold:550000, warm:50000, updated:300000}[row.visit]
      : row.phase === 'Python' ? 7000000 : 16000
    assert.ok(row.gzipBytes <= bytes, row.visit + ' ' + row.phase + ' exceeds ' + bytes + ' bytes')
    assert.ok((row.editorMs ?? row.startupMs) <= (row.phase === 'Python' ? 18000 : 4000), row.phase + ' too slow')
    if (row.runMs !== undefined) assert.ok(row.runMs <= 1000, row.phase + ' fixture too slow')
  }
} finally {
  await browser.close()
  server.close()
}
