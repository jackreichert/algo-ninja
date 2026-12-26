import {expect, test, type Page} from '@playwright/test'

const DB = 'algo-dojo-studio'

async function clearStudio(page: Page) {
  await page.evaluate(name => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(name)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error ?? new Error('Could not clear studio storage.'))
    request.onblocked = () => reject(new Error('Studio storage is still open.'))
  }), DB)
}

async function openDesign(page: Page) {
  await page.goto('./system-design/16-notifications')
  await clearStudio(page)
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')
}

async function bytes(page: Page) {
  const raw = await page.locator('.studio-bytes').textContent()
  if (!raw) throw new Error('missing design document')
  return raw
}

async function storedDocument(page: Page) {
  return page.evaluate(async name => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(name)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error ?? new Error('open failed'))
    })
    try {
      return await new Promise<string>(resolve => {
        if (!db.objectStoreNames.contains('drafts')) {
          resolve('')
          return
        }
        const tx = db.transaction('drafts', 'readonly')
        const get = tx.objectStore('drafts').get('notifications')
        get.onsuccess = () => {
          const value = get.result as {document?: unknown} | undefined
          resolve(value?.document ? JSON.stringify(value.document) : '')
        }
        get.onerror = () => resolve('')
      })
    } finally {
      db.close()
    }
  }, DB)
}

async function keptDocuments(page: Page) {
  return page.evaluate(async name => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(name)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error ?? new Error('open failed'))
    })
    try {
      return await new Promise<string[]>(resolve => {
        if (!db.objectStoreNames.contains('kept')) {
          resolve([])
          return
        }
        const tx = db.transaction('kept', 'readonly')
        const get = tx.objectStore('kept').getAll()
        get.onsuccess = () => {
          const rows = Array.isArray(get.result) ? get.result as {document?: unknown}[] : []
          resolve(rows.map(row => JSON.stringify(row.document ?? null)))
        }
        get.onerror = () => resolve([])
      })
    } finally {
      db.close()
    }
  }, DB)
}

async function waitSaved(page: Page, expected?: string) {
  await expect.poll(async () => {
    const phase = await page.locator('[data-save]').getAttribute('data-save')
    const text = await bytes(page)
    if (expected && text !== expected) return 'document'
    const stored = await storedDocument(page)
    if (!stored) return phase
    try {
      return phase === 'saved' && JSON.stringify(JSON.parse(stored)) === JSON.stringify(JSON.parse(text)) ? 'saved' : phase
    } catch {
      return phase
    }
  }).toBe('saved')
}

test('reload restores the layout after a move and after undo', async ({page}) => {
  await page.addInitScript(() => {
    localStorage.setItem('algo-dojo:v1', '{"sentinel":1}')
  })
  await openDesign(page)
  await expect(page.getByText('Saved locally')).toHaveCount(0)
  const editing = page.getByRole('region', {name: 'Editing'})
  await page.getByRole('button', {name: 'Add API', exact: true}).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('button', {name: 'Add Queue', exact: true}).click()
  await page.getByRole('button', {name: 'Add Worker', exact: true}).click()
  await expect(page.locator('.react-flow__node')).toHaveCount(3)
  await editing.getByLabel('Note text').fill('hold for retry')
  await editing.getByRole('button', {name: 'Add note', exact: true}).click()
  await editing.getByLabel('Group label').fill('lane')
  await editing.getByRole('checkbox', {name: 'Include Queue (n2)', exact: true}).check()
  await editing.getByRole('button', {name: 'Create group', exact: true}).click()
  await page.getByRole('button', {name: 'Zoom in', exact: true}).click()
  const built = await bytes(page)
  expect(built).toContain('hold for retry')
  expect(JSON.parse(built).view.groups).toHaveLength(1)

  await editing.getByRole('button', {name: 'Edit Queue (n2)', exact: true}).click()
  const properties = page.getByRole('region', {name: 'Properties'})
  await properties.getByLabel('Position X').fill('48')
  await properties.getByLabel('Position Y').fill('64')
  await properties.getByRole('button', {name: 'Move component', exact: true}).click()
  await expect.poll(() => bytes(page)).not.toBe(built)
  const moved = await bytes(page)
  await page.getByRole('button', {name: 'Undo', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(built)
  await waitSaved(page, built)
  await page.reload()
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(built)

  await page.getByRole('region', {name: 'Editing'}).getByRole('button', {name: 'Edit Queue (n2)', exact: true}).click()
  await page.getByRole('region', {name: 'Properties'}).getByLabel('Position X').fill('180')
  await page.getByRole('region', {name: 'Properties'}).getByLabel('Position Y').fill('96')
  await page.getByRole('region', {name: 'Properties'}).getByRole('button', {name: 'Move component', exact: true}).click()
  await expect.poll(() => bytes(page)).not.toBe(built)
  const movedAgain = await bytes(page)
  expect(movedAgain).not.toBe(moved)
  await waitSaved(page, movedAgain)
  await page.reload()
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(movedAgain)

  await page.goto('./system-design/library')
  await page.getByRole('searchbox', {name: 'Search components'}).fill('Queue')
  await page.getByRole('button', {name: 'Queue information', exact: true}).click()
  await page.getByRole('button', {name: 'AWS', exact: true}).click()
  await expect(page.getByRole('link', {name: 'Amazon SQS', exact: true})).toBeVisible()
  await expect(page.locator('.library-bytes')).toContainText('"nodes":[]')
  await page.goto('./system-design/16-notifications')
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(movedAgain)
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')
})

test('export, clear, and restore compare the complete document', async ({page, browser}) => {
  await openDesign(page)
  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  const editing = page.getByRole('region', {name: 'Editing'})
  await editing.getByLabel('Note text').fill('keep this note')
  await editing.getByRole('button', {name: 'Add note', exact: true}).click()
  await page.getByRole('button', {name: 'Zoom in', exact: true}).click()
  const raw = await bytes(page)
  await waitSaved(page, raw)
  const expected = JSON.parse(raw) as {assumptions: string[], decision: string}
  expected.assumptions = ['Assumption one.']
  expected.decision = 'Decision text.'
  const file = JSON.stringify(expected)

  await page.reload()
  await clearStudio(page)
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')

  const context = await browser.newContext()
  const fresh = await context.newPage()
  try {
    const target = new URL(page.url())
    target.pathname = '/algo-dojo/system-design/16-notifications'
    target.hash = ''
    await fresh.goto(target.href)
    await fresh.getByRole('button', {name: 'Build design', exact: true}).click()
    await expect(fresh.locator('.studio-bytes')).toContainText('"nodes":[]')
    fresh.once('dialog', dialog => {
      void dialog.accept()
    })
    await fresh.locator('.studio-savebar input[type="file"]').setInputFiles({
      name: 'notifications-draft.json',
      mimeType: 'application/json',
      buffer: Buffer.from(file),
    })
    await waitSaved(fresh)
    expect(JSON.parse(await bytes(fresh))).toEqual(expected)
    await fresh.reload()
    await fresh.getByRole('button', {name: 'Build design', exact: true}).click()
    await expect.poll(async () => JSON.stringify(JSON.parse(await bytes(fresh)))).toBe(JSON.stringify(expected))
  } finally {
    await context.close()
  }
})

test('a cancelled import and an invalid edge leave the draft', async ({page}) => {
  await openDesign(page)
  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  await waitSaved(page)
  const saved = await bytes(page)
  let asked = false
  page.on('dialog', dialog => {
    asked = true
    void dialog.dismiss()
  })
  const input = page.locator('.studio-savebar input[type="file"]')
  const doc = JSON.parse(saved) as {decision: string, edges: unknown[], schemaVersion: number}
  doc.decision = 'Replacement'
  await input.setInputFiles({
    name: 'replacement.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(doc)),
  })
  await expect.poll(() => asked).toBe(true)
  expect(await bytes(page)).toBe(saved)

  asked = false
  const bad = structuredClone(doc)
  bad.edges = [{id: 'e1', from: 'n1', to: 'missing', operation: 'enqueue'}]
  await input.setInputFiles({
    name: 'bad-edge.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(bad)),
  })
  await expect(page.getByRole('alert')).toContainText('That backup was not used.')
  expect(asked).toBe(false)
  expect(await bytes(page)).toBe(saved)

  const future = structuredClone(doc)
  future.schemaVersion = 2
  await input.setInputFiles({
    name: 'future.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(future)),
  })
  await expect(page.getByRole('alert')).toContainText('That backup was not used.')
  expect(asked).toBe(false)
  expect(await bytes(page)).toBe(saved)
  await page.reload()
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(saved)
})

test('a quota failure keeps the draft for download and retry', async ({page}) => {
  await page.addInitScript(() => {
    const original = IDBObjectStore.prototype.put
    let block = true
    let attempts = 0
    IDBObjectStore.prototype.put = function (value: unknown, key?: IDBValidKey) {
      const record = value as {exerciseId?: string}
      if (record?.exerciseId === 'notifications') {
        attempts += 1
        if (block) throw new DOMException('full', 'QuotaExceededError')
      }
      return original.call(this, value, key)
    }
    const bridge = window as unknown as {__allowSave?: () => void, __saveAttempts?: () => number}
    bridge.__allowSave = () => {
      block = false
    }
    bridge.__saveAttempts = () => attempts
    localStorage.setItem('algo-dojo:v1', '{"sentinel":1}')
  })
  await openDesign(page)
  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  await expect(page.locator('[data-save="unsaved"]')).toHaveText('Unsaved')
  await expect(page.getByText('Saved locally')).toHaveCount(0)
  await expect(page.getByRole('alert')).toContainText('This design is still here.')
  const draft = await bytes(page)
  expect(draft).toContain('API')
  expect(await storedDocument(page)).toBe('')
  const attempts = () => page.evaluate(() => (window as unknown as {__saveAttempts: () => number}).__saveAttempts())
  const tried = await attempts()
  await page.getByRole('button', {name: 'Try saving again', exact: true}).click()
  await expect.poll(attempts).toBeGreaterThan(tried)
  await expect(page.locator('[data-save="unsaved"]')).toBeVisible()
  await page.evaluate(() => (window as unknown as {__allowSave: () => void}).__allowSave())
  await page.getByRole('button', {name: 'Try saving again', exact: true}).click()
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')
  expect(await bytes(page)).toBe(draft)
  await page.reload()
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(draft)
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')
})

test('a second tab with an older revision cannot overwrite the newer one', async ({page}) => {
  await page.addInitScript(() => {
    localStorage.setItem('algo-dojo:v1', '{"sentinel":1}')
  })
  await openDesign(page)
  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  await waitSaved(page)
  const first = await bytes(page)

  const other = await page.context().newPage()
  await other.goto('./system-design/16-notifications')
  await other.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect.poll(() => bytes(other)).toBe(first)

  await page.getByRole('button', {name: 'Add Queue', exact: true}).click()
  await waitSaved(page)
  const newer = await bytes(page)
  expect(newer).not.toBe(first)

  await other.getByRole('button', {name: 'Add Worker', exact: true}).click()
  await expect(other.getByRole('alert')).toContainText('A newer revision is already saved.')
  await expect(other.getByText('Saved locally')).toHaveCount(0)
  const older = await bytes(other)
  expect(older).toContain('Worker')
  expect(older).not.toBe(newer)
  expect(await bytes(page)).toBe(newer)
  await expect(other.getByRole('button', {name: 'Download saved revision', exact: true})).toBeVisible()
  await expect(other.getByRole('button', {name: 'Download kept conflict 1', exact: true})).toBeVisible()

  await page.reload()
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(newer)
  expect(await storedDocument(page)).not.toBe('')
  expect(JSON.parse(await storedDocument(page))).toEqual(JSON.parse(newer))
  const kept = await keptDocuments(page)
  expect(kept.some(item => item.includes('Worker'))).toBe(true)
  expect(kept.some(item => item.includes('Queue'))).toBe(false)
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')
  await other.close()
})
