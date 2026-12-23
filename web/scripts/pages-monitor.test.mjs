import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {waitForRevision, assetStage, ignoredRequestFailure} from './pages-monitor.mjs'

const sha = 'a'.repeat(40)
test('retry only stale or missing deployments, up to five probes', async t => {
  let count = 0
  let responses = [404, 'b'.repeat(40), sha]
  const server = createServer((req, res) => {
    count++
    const next = responses.shift()
    if (typeof next === 'number') res.writeHead(next)
    res.end('<meta name="algo-ninja-revision" content="' + next + '">')
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port + '/project/'
  const check = () => waitForRevision(url, sha, async () => {})
  await check()
  assert.equal(count, 3)
  await assert.rejects(check, /missing revision/)
  assert.equal(count, 8)
  responses = [503]
  await assert.rejects(check, /503/)
  assert.equal(count, 9)
})

test('distinguish missing assets', () => {
  const stage = path => assetStage('https://example.org/site/' + path)
  assert.equal(stage('assets/index.js'), 'Site assets')
  assert.equal(stage('runtime/python_stdlib.zip'), 'Python runtime')
  assert.equal(stage('npm/pyodide@0.29.3/pyodide.asm.wasm'), 'Python runtime')
  assert.equal(stage('system-designs/file.json'), 'Studio assets')
})

test('ignore cancelled navigations and a blocked third-party beacon', () => {
  const origin = 'https://algo.ninja'
  const beacon = 'https://static.cloudflareinsights.com/beacon.min.js/v1'
  assert.equal(ignoredRequestFailure('net::ERR_ABORTED', origin + '/art/torii.svg', origin), true)
  assert.equal(ignoredRequestFailure('csp', beacon, origin), true)
  assert.equal(ignoredRequestFailure('net::ERR_BLOCKED_BY_CSP', beacon, origin), true)
  assert.equal(ignoredRequestFailure('csp', origin + '/assets/index.js', origin), false)
  assert.equal(ignoredRequestFailure('net::ERR_FAILED', origin + '/assets/index.js', origin), false)
})
