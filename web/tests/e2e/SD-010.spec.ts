import {mkdtempSync, readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {expect, test, type Locator, type Page} from '@playwright/test'

const MARKER = 'sd010-canary-9k3m'
const CANVAS = /studio-canvas|\/assets\/Canvas-/
const PREVIEW = 'http://127.0.0.1:4194/algo-dojo/'

type DraftFile = {
  nodes: {id: string, label: string, type: string}[]
  edges: {id: string, from: string, to: string, operation: string}[]
  view: {notes: {text: string}[]}
  decision: string
}

type Traffic = {url: string, body: string, headers: string}

test.describe.configure({timeout: 180000})

function watch(page: Page) {
  const traffic: Traffic[] = []
  const logs: string[] = []
  page.on('request', request => {
    const headers = Object.entries(request.headers()).map(([name, value]) => `${name}: ${value}`).join('\n')
    traffic.push({url: request.url(), body: request.postData() ?? '', headers})
  })
  page.on('websocket', socket => {
    traffic.push({url: socket.url(), body: '', headers: ''})
  })
  page.on('console', message => {
    logs.push(message.text())
  })
  return {traffic, logs}
}

function assertQuiet(traffic: Traffic[], logs: string[], pageUrl: string) {
  const blob = traffic.map(item => `${item.url}\n${item.body}\n${item.headers}`).join('\n')
  expect(blob).not.toContain(MARKER)
  expect(logs.join('\n')).not.toContain(MARKER)
  expect(pageUrl).not.toContain(MARKER)
}

function requestedCanvas(traffic: Traffic[]) {
  return traffic.some(item => CANVAS.test(item.url))
}

async function keyActivate(page: Page, control: Locator) {
  await control.focus()
  await page.keyboard.press('Enter')
}

async function replaceText(page: Page, field: Locator, value: string) {
  await field.focus()
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.press('Backspace')
  await page.keyboard.type(value)
  await expect(field).toHaveValue(value)
}

async function chooseRadio(page: Page, radio: Locator) {
  await radio.focus()
  await page.keyboard.press('Space')
  if (await radio.isChecked()) return
  await page.keyboard.press('Space')
  await expect(radio).toBeChecked()
}

async function clearStudio(page: Page) {
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase('algo-dojo-studio')
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error ?? new Error('Could not clear studio storage.'))
    request.onblocked = () => reject(new Error('Studio storage is still open.'))
  }))
}

async function bytes(page: Page) {
  const raw = await page.locator('.studio-bytes').textContent()
  if (!raw) throw new Error('missing design document')
  return raw
}

async function documentOf(page: Page) {
  return JSON.parse(await bytes(page)) as DraftFile
}

async function storedDocument(page: Page) {
  return page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open('algo-dojo-studio')
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error ?? new Error('open failed'))
    })
    try {
      return await new Promise<string>(resolve => {
        if (!db.objectStoreNames.contains('drafts')) {
          resolve('')
          return
        }
        const get = db.transaction('drafts', 'readonly').objectStore('drafts').get('notifications')
        get.onsuccess = () => {
          const value = get.result as {document?: unknown} | undefined
          resolve(value?.document ? JSON.stringify(value.document) : '')
        }
        get.onerror = () => resolve('')
      })
    } finally {
      db.close()
    }
  })
}

async function openSheet(page: Page, name: 'Components' | 'Editing') {
  await keyActivate(page, page.getByRole('button', {name, exact: true}))
  await expect(page.getByRole('dialog', {name, exact: true})).toBeVisible()
  return page.getByRole('dialog', {name, exact: true})
}

async function closeSheet(page: Page) {
  const name = await page.getByRole('dialog').getAttribute('aria-label')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  if (name) await expect(page.getByRole('button', {name, exact: true})).toBeFocused()
}

async function connectParts(page: Page, editing: Locator, from: string, operation: string, to: string, traffic: string) {
  await editing.getByLabel('Source').selectOption({label: from})
  await editing.getByLabel('Target').selectOption({label: to})
  await editing.getByLabel('Operation').selectOption(operation)
  await editing.getByLabel('Traffic').selectOption({label: traffic})
  await keyActivate(page, editing.getByRole('button', {name: 'Connect', exact: true}))
}

async function expectCycleEvidence(page: Page) {
  const review = page.getByRole('region', {name: 'Review'})
  const finding = review.locator('[data-finding="urgent-failure"]')
  await expect(finding).toHaveAttribute('data-finding-status', 'Gap')
  const doc = await documentOf(page)
  const fail = doc.edges.find(edge => edge.operation === 'fail' && edge.from === 'n3' && edge.to === 'n2')
  const queue = doc.nodes.find(node => node.id === 'n2')
  if (!fail || !queue) throw new Error('missing retry cycle')
  expect(queue.label).toContain(MARKER)
  const edgeIds = (await finding.getAttribute('data-evidence-edges') ?? '').split(' ').filter(Boolean)
  const nodeIds = (await finding.getAttribute('data-path') ?? '').split(' ').filter(Boolean)
  expect(edgeIds).toContain(fail.id)
  expect(nodeIds).toContain('n2')
  expect(nodeIds).toContain('n3')
  await keyActivate(page, finding)
  const item = finding.locator('xpath=..')
  await expect(item).toContainText(queue.label)
  await expect(item).toContainText('fail from')
  await expect(page.locator('.react-flow__node[data-id="n2"]')).toContainText(queue.label)
  await expect(page.locator('.react-flow__node[data-id="n2"]')).toContainText('Evidence')
  await expect(page.locator(`.react-flow__edge[data-id="${fail.id}"]`).first()).toContainText('Evidence')
  for (const id of nodeIds) {
    const node = doc.nodes.find(item => item.id === id)
    if (!node) throw new Error(`finding names a missing component ${id}`)
    await expect(page.locator(`.react-flow__node[data-id="${id}"]`)).toContainText(node.label)
  }
  const editing = await openSheet(page, 'Editing')
  await expect(editing.locator('[data-evidence-node="n2"]')).toBeVisible()
  await expect(editing.locator(`[data-evidence-edge="${fail.id}"]`)).toBeVisible()
  await expect(editing.locator('[data-evidence-node="n2"]')).toContainText(queue.label)
  await closeSheet(page)
}

test('reader-only pages do not request the canvas bundle', async ({page}) => {
  const {traffic} = watch(page)
  const routes = [
    {url: './', ready: page.getByRole('link', {name: 'System design', exact: true})},
    {url: './#/drills', ready: page.getByRole('heading', {name: 'Drills', exact: true})},
    {url: './#/lessons/the-drill', ready: page.locator('h1').first()},
    {url: './#/system-design', ready: page.getByRole('heading', {name: 'System design', exact: true})},
    {url: './#/system-design/page/principles', ready: page.getByRole('heading', {name: 'Principles', exact: true})},
    {url: './#/system-design/page/readme', ready: page.getByRole('heading', {name: 'System design practice', exact: true})},
    {url: './#/system-design/page/review', ready: page.getByRole('heading', {name: 'Review a decision', exact: true})},
    {url: './#/system-design/01-algoexpert', ready: page.getByRole('heading', {level: 1})},
    {url: './#/system-design/15-rate-limiter', ready: page.getByRole('heading', {level: 1})},
    {url: './#/system-design/library', ready: page.getByRole('heading', {name: 'Component library', exact: true})},
    {url: './#/system-design/16-notifications', ready: page.getByRole('button', {name: 'Build design', exact: true})},
  ]
  for (const route of routes) {
    await page.goto(route.url)
    await expect(route.ready).toBeVisible()
    await page.waitForLoadState('networkidle')
    expect(requestedCanvas(traffic)).toBe(false)
    expect(traffic.some(item => item.url.includes('/system-designs/answers/'))).toBe(false)
  }
  const preloads = await page.locator('link[rel="modulepreload"]').evaluateAll(nodes => {
    return nodes.map(node => node.getAttribute('href') ?? '')
  })
  expect(preloads.some(href => CANVAS.test(href))).toBe(false)
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toBeVisible()
  await expect(page.locator('main details')).toHaveCount(1)

  await page.setViewportSize({width: 390, height: 844})
  await page.goto('./#/system-design/page/review')
  await expect(page.getByRole('heading', {name: 'Review a decision', exact: true})).toBeVisible()
  await page.waitForLoadState('networkidle')
  expect(requestedCanvas(traffic)).toBe(false)
  expect(traffic.some(item => item.url.includes('/system-designs/answers/'))).toBe(false)
})

test.describe('narrow keyboard session', () => {
  test.use({viewport: {width: 390, height: 844}, hasTouch: true})

test('a narrow keyboard session keeps the marker local and recovers the backup', async ({page}) => {
  const {traffic, logs} = watch(page)
  await page.addInitScript(() => {
    const original = IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put = function (value: unknown, key?: IDBValidKey) {
      const record = value as {exerciseId?: string}
      if (record?.exerciseId === 'notifications') throw new DOMException('full', 'QuotaExceededError')
      return original.call(this, value, key)
    }
    localStorage.setItem('algo-dojo:v1', '{"sentinel":1}')
  })
  await page.goto('./#/system-design/16-notifications')
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toBeVisible()
  await page.waitForLoadState('networkidle')
  expect(requestedCanvas(traffic)).toBe(false)
  await clearStudio(page)
  await keyActivate(page, page.getByRole('button', {name: 'Build design', exact: true}))
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')
  await expect.poll(() => requestedCanvas(traffic)).toBe(true)

  const components = await openSheet(page, 'Components')
  await keyActivate(page, components.getByRole('button', {name: 'Add API', exact: true}))
  await expect(page.locator('[data-save="unsaved"]')).toHaveText('Unsaved')
  await expect(page.locator('.studio-savebar')).toContainText('This design is still here.')
  await keyActivate(page, components.getByRole('button', {name: 'Add Queue', exact: true}))
  await keyActivate(page, components.getByRole('button', {name: 'Add Worker', exact: true}))
  await expect(page.locator('.react-flow__node')).toHaveCount(3)
  await expect(page.locator('.studio-place')).toHaveCount(0)
  await closeSheet(page)

  const editing = await openSheet(page, 'Editing')
  await connectParts(page, editing, 'API (n1)', 'enqueue', 'Queue (n2)', 'urgent')
  await connectParts(page, editing, 'Queue (n2)', 'dequeue', 'Worker (n3)', 'None')
  await connectParts(page, editing, 'Worker (n3)', 'fail', 'Queue (n2)', 'urgent')
  await expect(page.locator('.react-flow__edge')).toHaveCount(3)
  await expect(page.locator('.studio-place')).toHaveCount(0)

  await keyActivate(page, editing.getByRole('button', {name: 'Edit API (n1)', exact: true}))
  const properties = editing.getByRole('region', {name: 'Properties'})
  await chooseRadio(page, properties.getByRole('radio', {name: 'ingress', exact: true}))
  await keyActivate(page, properties.getByRole('button', {name: 'Apply settings', exact: true}))

  await keyActivate(page, editing.getByRole('button', {name: 'Edit Queue (n2)', exact: true}))
  await chooseRadio(page, properties.getByRole('radio', {name: 'urgent', exact: true}))
  await replaceText(page, properties.getByLabel('Label', {exact: true}), `Queue ${MARKER}`)
  await keyActivate(page, properties.getByRole('button', {name: 'Apply settings', exact: true}))
  await expect(editing.getByRole('button', {name: `Edit Queue ${MARKER} (n2)`, exact: true})).toBeVisible()

  await keyActivate(page, editing.getByRole('button', {name: 'Edit Worker (n3)', exact: true}))
  await chooseRadio(page, properties.getByRole('radio', {name: 'urgent', exact: true}))
  await replaceText(page, properties.getByLabel('Attempt limit', {exact: true}), '2')
  await keyActivate(page, properties.getByRole('button', {name: 'Apply settings', exact: true}))

  await replaceText(page, editing.getByLabel('Note text', {exact: true}), MARKER)
  await replaceText(page, editing.getByLabel('Note X', {exact: true}), '40')
  await replaceText(page, editing.getByLabel('Note Y', {exact: true}), '48')
  await keyActivate(page, editing.getByRole('button', {name: 'Add note', exact: true}))
  await expect(editing.getByRole('button', {name: `Edit ${MARKER}`, exact: true})).toBeVisible()
  await expect(editing.getByRole('button', {name: `Edit fail from Worker to Queue ${MARKER}`, exact: true})).toBeVisible()
  await closeSheet(page)
  await expect(page.locator('.studio-note')).toHaveText(MARKER)

  const practice = page.getByRole('region', {name: 'Practice'})
  const decision = practice.getByRole('textbox', {name: 'What customer evidence matters?', exact: true})
  await replaceText(page, decision, MARKER)
  await keyActivate(page, practice.getByRole('button', {name: 'Save decision', exact: true}))
  const drafted = await documentOf(page)
  expect(drafted.decision).toContain(MARKER)
  expect(drafted.view.notes.some(note => note.text === MARKER)).toBe(true)
  expect(drafted.edges.some(edge => edge.operation === 'fail' && edge.from === 'n3' && edge.to === 'n2')).toBe(true)
  assertQuiet(traffic, logs, page.url())

  const review = page.getByRole('region', {name: 'Review'})
  await keyActivate(page, review.getByRole('button', {name: 'Check structure', exact: true}))
  await expect(review).toHaveAttribute('data-review', 'current')
  await expectCycleEvidence(page)
  assertQuiet(traffic, logs, page.url())

  const again = await openSheet(page, 'Editing')
  await keyActivate(page, again.getByRole('button', {name: 'Edit Worker (n3)', exact: true}))
  await replaceText(page, again.getByRole('region', {name: 'Properties'}).getByLabel('Attempt limit', {exact: true}), '5')
  await keyActivate(page, again.getByRole('button', {name: 'Apply settings', exact: true}))
  await closeSheet(page)
  await expect(review).toHaveAttribute('data-review', 'stale')
  await expect(review.locator('.studio-review-summary')).toHaveText('This check is out of date.')
  await expectCycleEvidence(page)

  const beforeReference = await bytes(page)
  await keyActivate(page, practice.getByRole('button', {name: 'Open reference diagram', exact: true}))
  const reference = page.getByRole('region', {name: 'Reference diagram'})
  await expect(reference).toBeVisible()
  await expect.poll(async () => reference.getAttribute('data-nodes')).not.toBe('0')
  const diagram = page.getByRole('textbox', {name: 'Reference diagram text'})
  await expect(diagram).toHaveAttribute('readonly', '')
  await expect(diagram).not.toHaveValue('')
  expect(await bytes(page)).toBe(beforeReference)
  await expect(page.locator('.studio-node')).toHaveCount(3)
  await expect(page.locator('.studio-note')).toHaveText(MARKER)
  expect(traffic.some(item => item.url.includes('/system-designs/answers/'))).toBe(false)
  assertQuiet(traffic, logs, page.url())

  const beforeImport = await bytes(page)
  const input = page.locator('.studio-savebar input[type="file"]')
  await input.setInputFiles({
    name: 'broken.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{'),
  })
  await expect(page.locator('.studio-savebar [role="alert"]')).toHaveText('That backup was not used.')
  expect(await bytes(page)).toBe(beforeImport)
  await input.setInputFiles({
    name: 'future.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({schemaVersion: 2, exerciseId: 'notifications'})),
  })
  await expect(page.locator('.studio-savebar [role="alert"]')).toHaveText('That backup was not used.')
  expect(await bytes(page)).toBe(beforeImport)

  await keyActivate(page, page.getByRole('button', {name: 'Try saving again', exact: true}))
  await expect(page.locator('[data-save="unsaved"]')).toHaveText('Unsaved')
  await expect(page.locator('.studio-savebar')).toContainText('This design is still here.')
  expect(await storedDocument(page)).toBe('')
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')

  const savedText = await bytes(page)
  const downloadPromise = page.waitForEvent('download')
  await keyActivate(page, page.getByRole('button', {name: 'Download draft', exact: true}))
  const download = await downloadPromise
  const directory = mkdtempSync(join(tmpdir(), 'sd010-'))
  const file = join(directory, 'notifications-draft.json')
  await download.saveAs(file)
  const backup = readFileSync(file, 'utf8')
  expect(backup).toBe(savedText)
  expect(backup).toContain(MARKER)
  assertQuiet(traffic, logs, page.url())

  const browser = page.context().browser()
  if (!browser) throw new Error('missing browser')
  const clean = await browser.newContext({
    baseURL: PREVIEW,
    viewport: {width: 390, height: 844},
    hasTouch: true,
  })
  try {
    await clean.addInitScript(() => localStorage.setItem('algo-dojo:v1', '{"sentinel":1}'))
    const fresh = await clean.newPage()
    const recovered = watch(fresh)
    await fresh.goto('./#/system-design/16-notifications')
    await expect(fresh.getByRole('button', {name: 'Build design', exact: true})).toBeVisible()
    await clearStudio(fresh)
    await keyActivate(fresh, fresh.getByRole('button', {name: 'Build design', exact: true}))
    await expect(fresh.locator('.studio-bytes')).toContainText('"nodes":[]')
    fresh.once('dialog', dialog => {
      void dialog.accept()
    })
    await fresh.locator('.studio-savebar input[type="file"]').setInputFiles({
      name: 'notifications-draft.json',
      mimeType: 'application/json',
      buffer: Buffer.from(backup),
    })
    await expect(fresh.locator('.studio-node')).toHaveCount(3)
    await expect(fresh.locator('.studio-note')).toHaveText(MARKER)
    await expect(fresh.locator('[data-save="saved"]')).toHaveText('Saved locally')
    expect(await bytes(fresh)).toBe(backup)
    await fresh.reload()
    await keyActivate(fresh, fresh.getByRole('button', {name: 'Build design', exact: true}))
    await expect.poll(async () => bytes(fresh)).toBe(backup)
    await expect(fresh.locator('.studio-note')).toHaveText(MARKER)
    const restored = fresh.getByRole('region', {name: 'Review'})
    await keyActivate(fresh, restored.getByRole('button', {name: 'Check structure', exact: true}))
    await expect(restored).toHaveAttribute('data-review', 'current')
    await expectCycleEvidence(fresh)
    expect(await fresh.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')
    expect(recovered.traffic.some(item => item.url.includes('/system-designs/answers/'))).toBe(false)
    assertQuiet(recovered.traffic, recovered.logs, fresh.url())
  } finally {
    await clean.close()
  }
})
})
