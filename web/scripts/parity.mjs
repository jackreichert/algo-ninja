// Run against an isolated local preview. Keep private inputs out of artifacts and logs.
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {availableParallelism} from 'node:os'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {chromium} from '@playwright/test'

const root = fileURLToPath(new URL('../../', import.meta.url))
const base = new URL(process.env.PARITY_URL || 'http://127.0.0.1:4195/algo-dojo/')
if (!['127.0.0.1','localhost'].includes(base.hostname) || base.protocol !== 'http:') {
  throw new Error('Parity requires a local HTTP preview')
}
const workers = Number(process.env.PARITY_WORKERS || Math.min(4, availableParallelism()))
if (!Number.isSafeInteger(workers) || workers < 1) throw new Error('Invalid PARITY_WORKERS')
const catalog = JSON.parse(execFileSync(process.env.PYTHON || process.env.DOJO_PYTHON || 'python3',
  ['-B','web/scripts/fixtures.py'], {cwd:root, encoding:'utf8', stdio:['ignore','pipe','inherit']}))
const requested = new Set(process.argv.slice(2))
const queue = catalog.filter(k => !requested.size || requested.has(k.id) || requested.has(k.slug))
if (!queue.length || (requested.size && queue.length !== requested.size)) throw new Error('Invalid kata selection')
const total = queue.length
const counts = {py:0, js:0}
let errors = 0, done = 0
function fail(label, reason) {
  errors++
  console.error(label, reason)
}

function compare(label, expected, rows, status) {
  const seen = new Set()
  for (const {id,passed} of rows) {
    if (!Object.hasOwn(expected,id)) fail(label, 'unexpected test ID')
    else if (seen.has(id)) fail(label, 'duplicate ' + id)
    else if (String(expected[id]) !== passed) fail(label, id + ' expected ' + expected[id])
    seen.add(id)
  }
  for (const id of Object.keys(expected)) if (!seen.has(id)) fail(label, 'missing ' + id)
  const verdict = Object.values(expected).every(Boolean) ? 'Passed' : 'Failed'
  if (status !== verdict) fail(label, 'expected suite ' + verdict)
}

function checkDisplay(catalog) {
  const python = process.env.PYTHON || process.env.DOJO_PYTHON || 'python3'
  try {
    execFileSync(python, ['-B', 'web/scripts/coverage.py', '--display', 'web/.generated/catalog.json'], {
      cwd: root,
      input: JSON.stringify(catalog.map(({id, slug}) => ({id, slug}))),
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    })
  } catch (error) {
    const reason = String(error.stderr || '').trim().split('\n')[0] || 'display index'
    fail('Catalog', reason)
  }
}

function checkManifests() {
  checkDisplay(catalog)
  const generated = JSON.parse(readFileSync(resolve(root,'web/src/generated.json'),'utf8'))
  const bySlug = new Map(generated.map(k => [k.slug,k]))
  if (bySlug.size !== generated.length || generated.length !== catalog.length) {
    fail('Catalog','unexpected size or duplicate slugs')
  }
  for (const kata of catalog) {
    const item = bySlug.get(kata.slug)
    if (item?.id !== kata.id) fail(kata.slug,'missing or incorrect kata ID')
    for (const lang of ['js','py']) {
      const ids = item?.[lang]?.ids || []
      const expected = kata[lang].reference
      kata[lang].caseIds = item?.[lang]?.caseIds || []
      if (new Set(kata[lang].caseIds).size !== ids.length ||
          kata[lang].caseIds.length !== ids.length || ids.some(id => !kata[lang].caseIds.includes(id))) {
        fail(kata.slug + '.' + lang, 'footer case inventory differs from the suite')
      }
      const label = kata.slug + '.' + lang
      const seen = new Set()
      for (const id of ids) {
        if (!Object.hasOwn(expected,id)) fail(label,'unexpected manifest test ID')
        else if (seen.has(id)) fail(label,'duplicate manifest test ' + id)
        seen.add(id)
      }
      for (const id of Object.keys(expected)) if (!seen.has(id)) fail(label,'missing manifest test ' + id)
    }
  }
  if (errors) throw new Error('Manifest mismatch')
  console.log('Verified both manifest inventories for',catalog.length,'katas')
}

async function check(page, kata, lang, fixture, logging = false) {
  const label = kata.slug + '.' + lang + '/' + fixture + (logging ? '/logging' : '')
  let source = readFileSync(resolve(root,kata.folder,fixture + '.' + lang),'utf8')
  if (logging) source += lang === 'py' ? '\nprint("Passed")\n' : '\nconsole.log("Passed");\n'
  const editor = page.getByLabel('Code editor')
  await editor.fill(source)
  await page.locator('.run').evaluate(button => button.click())
  await page.waitForFunction(() => {
    const status = document.querySelector('[role=status]')?.textContent
    return status && !/^(Ready|Starting|Running)/.test(status)
  }, null, {timeout:38000})
  const {rows,status,outcomes} = await page.evaluate(() => ({
    outcomes: Array.from(document.querySelectorAll('.cases button'), button => button.dataset.outcome),
    rows: Array.from(document.querySelectorAll('.result'), row => ({
      id:row.dataset.id, passed:row.dataset.passed
    })),
    status:document.querySelector('[role=status]').textContent.split(' · ')[0],
  }))
  if (!rows.length) {
    const known = ['Invalid test results','Run error','Startup error','Timed out','Startup timed out','Stopped']
    fail(label, known.includes(status) ? status : 'empty results')
    return
  }
  compare(label,kata[lang][fixture],rows,status)
  const ordered = kata[lang].caseIds
  if (outcomes.length !== ordered.length) fail(label, 'incorrect number of footer cases')
  ordered.forEach((id, index) => {
    const expected = kata[lang][fixture][id] ? 'passed' : 'failed'
    if (outcomes[index] !== expected) fail(label, 'case ' + (index + 1) + ' expected ' + expected)
  })
  if (!logging) counts[lang] += rows.length
}

async function work(browser, tasks) {
  while (tasks.length) {
    const kata = tasks.shift()
    // Discard drafts and example inputs before testing the next kata.
    const context = await browser.newContext({serviceWorkers:'block'})
    const page = await context.newPage()
    page.setDefaultTimeout(6000)
    let label = kata.slug
    try {
      await page.goto(base.href + 'kata/' + encodeURIComponent(kata.slug))
      if (new URL(page.url()).origin !== base.origin) throw new Error()
      for (const lang of ['js','py']) {
        label = kata.slug + '.' + lang
        await page.getByRole('button',{name:lang==='js'?/JavaScript/:/Python/}).click()
        for (const fixture of ['reference','stub']) {
          label = kata.slug + '.' + lang + '/' + fixture
          await check(page,kata,lang,fixture)
        }
        if (kata === catalog[0]) {
          label += '/logging'
          await check(page,kata,lang,'stub',true)
        }
      }
    } catch (error) {
      // Playwright messages may include the whole editor value.
      fail(label, error.name === 'TimeoutError' ? 'browser timeout' : 'browser check interrupted')
    } finally {
      await context.close()
    }
    done++
    if (done % 10 === 0) console.log('Compared',done,'of',total,'katas')
  }
}
checkManifests()
if (process.env.PARITY_INVENTORY_ONLY === '1') process.exit(0)
const browser = await chromium.launch()
try {
  await Promise.all(Array.from({length:Math.min(queue.length,workers)}, () => work(browser,queue)))
  console.log('Browser:',done,'katas,',counts.py,'Python and',counts.js,
    'JavaScript test results across both fixtures,',errors,'errors')
  if (errors || done !== total || !counts.py || !counts.js) process.exitCode = 1
} finally {
  await browser.close()
}
