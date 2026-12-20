import {readFileSync, readdirSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {expect, test} from 'vitest'
import {parseExercise} from '../../studio-core/model/exercise.mjs'
import {blankDraft, parseDraft, serializeDraft, type StudioDraft} from '../../studio-core/model/draft.mjs'
import exerciseFile from '../../../system-designs/16-notifications/exercise.json'
import {
  addGroup,
  addNode,
  addNote,
  endGesture,
  openHistory,
  previewPositions,
  setViewport,
  undo,
  type DraftExercise,
  type History,
} from '../../src/studio/canvas/commands'
import {STUDIO_DB_NAME, openStudioDatabase, type StudioDatabase} from '../../src/studio/storage/database'
import {
  DraftSession,
  proposeBackup,
  saveLabel,
  type SaveFailure,
  type SavePhase,
} from '../../src/studio/drafts/session'

const parsed = parseExercise(exerciseFile)
if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
const exercise: DraftExercise = {id: parsed.exercise.id, allowedTypes: parsed.exercise.allowedTypes}

type StoreRows = Map<string, unknown>

class FakeIndexedDB {
  quota = false
  blockOpen = false
  hold: Promise<void> | null = null
  readonly opened: string[] = []
  private readonly db = {stores: new Map<string, {keyPath: string, rows: StoreRows}>()}
  private gate: Promise<void> = Promise.resolve()

  open(name: string) {
    this.opened.push(name)
    const request = {
      result: this.connection(),
      error: null as DOMException | null,
      onupgradeneeded: null as (() => void) | null,
      onsuccess: null as (() => void) | null,
      onerror: null as (() => void) | null,
      onblocked: null as (() => void) | null,
    }
    queueMicrotask(() => {
      if (this.blockOpen) {
        request.error = new DOMException('blocked', 'SecurityError')
        request.onblocked?.()
        request.onerror?.()
        return
      }
      const missing = !this.db.stores.has('drafts') || !this.db.stores.has('kept')
      if (missing) request.onupgradeneeded?.()
      request.onsuccess?.()
    })
    return request
  }

  peek(store: string, key: string) {
    const row = this.db.stores.get(store)?.rows.get(key)
    return row === undefined ? undefined : structuredClone(row)
  }

  rows(store: string) {
    const bucket = this.db.stores.get(store)
    if (!bucket) return []
    return [...bucket.rows.values()].map(value => structuredClone(value))
  }

  seed(store: string, key: string, value: unknown) {
    let bucket = this.db.stores.get(store)
    if (!bucket) {
      bucket = {keyPath: store === 'kept' ? 'id' : 'exerciseId', rows: new Map()}
      this.db.stores.set(store, bucket)
    }
    bucket.rows.set(key, structuredClone(value))
  }

  private connection() {
    const db = this.db
    return {
      objectStoreNames: {contains: (name: string) => db.stores.has(name)},
      createObjectStore: (name: string, options?: {keyPath?: string}) => {
        if (!db.stores.has(name)) db.stores.set(name, {keyPath: options?.keyPath ?? '', rows: new Map()})
      },
      transaction: (names: string[], mode: 'readonly' | 'readwrite') => this.transaction(names, mode),
      close: () => {},
    }
  }

  private transaction(names: string[], mode: 'readonly' | 'readwrite') {
    const tx = {
      error: null as DOMException | null,
      oncomplete: null as (() => void) | null,
      onabort: null as (() => void) | null,
      onerror: null as (() => void) | null,
      aborted: false,
      abort() {
        this.aborted = true
        this.error = this.error ?? new DOMException('aborted', 'AbortError')
      },
    }
    const ops: ((snapshot: Map<string, StoreRows>) => void)[] = []
    const puts: {store: string, key: string, value: unknown}[] = []
    const previous = this.gate
    let release = () => {}
    const done = new Promise<void>(resolve => {
      release = resolve
    })
    this.gate = previous.then(() => done, () => done)
    void previous.then(() => {
      const snapshot = new Map<string, StoreRows>()
      for (const name of names) {
        const store = this.db.stores.get(name)
        if (!store) throw new Error(`Missing store ${name}`)
        const copy: StoreRows = new Map()
        for (const [key, value] of store.rows) copy.set(key, structuredClone(value))
        snapshot.set(name, copy)
      }
      queueMicrotask(() => {
        void this.finish(tx, ops, puts, snapshot, mode).finally(release)
      })
    })
    return {
      get error() {
        return tx.error
      },
      get oncomplete() {
        return tx.oncomplete
      },
      set oncomplete(fn: (() => void) | null) {
        tx.oncomplete = fn
      },
      get onabort() {
        return tx.onabort
      },
      set onabort(fn: (() => void) | null) {
        tx.onabort = fn
      },
      get onerror() {
        return tx.onerror
      },
      set onerror(fn: (() => void) | null) {
        tx.onerror = fn
      },
      abort() {
        tx.abort()
      },
      objectStore: (name: string) => ({
        get: (key: string) => {
          const request = {result: undefined as unknown, error: null, onsuccess: null as (() => void) | null, onerror: null as (() => void) | null}
          ops.push(snapshot => {
            const rows = snapshot.get(name)
            request.result = rows?.has(key) ? structuredClone(rows.get(key)) : undefined
            request.onsuccess?.()
          })
          return request
        },
        getAll: () => {
          const request = {result: [] as unknown[], error: null, onsuccess: null as (() => void) | null, onerror: null as (() => void) | null}
          ops.push(snapshot => {
            const rows = snapshot.get(name) ?? new Map()
            request.result = [...rows.values()].map(value => structuredClone(value))
            request.onsuccess?.()
          })
          return request
        },
        put: (value: {exerciseId?: string, id?: string}) => {
          if (this.quota) throw new DOMException('full', 'QuotaExceededError')
          const store = this.db.stores.get(name)
          const key = store?.keyPath === 'id' ? value.id : value.exerciseId
          if (!key) throw new Error('Missing record key')
          puts.push({store: name, key, value: structuredClone(value)})
          return {result: key, error: null, onsuccess: null, onerror: null}
        },
      }),
    }
  }

  private async finish(
    tx: {aborted: boolean, error: DOMException | null, oncomplete: (() => void) | null, onabort: (() => void) | null},
    ops: ((snapshot: Map<string, StoreRows>) => void)[],
    puts: {store: string, key: string, value: unknown}[],
    snapshot: Map<string, StoreRows>,
    mode: 'readonly' | 'readwrite',
  ) {
    try {
      for (const op of ops) op(snapshot)
    } catch (error) {
      tx.aborted = true
      tx.error = error instanceof DOMException ? error : new DOMException('failed', 'UnknownError')
    }
    if (tx.aborted) {
      tx.onabort?.()
      return
    }
    if (mode === 'readwrite' && this.hold) await this.hold
    if (tx.aborted) {
      tx.onabort?.()
      return
    }
    for (const put of puts) this.db.stores.get(put.store)?.rows.set(put.key, structuredClone(put.value))
    tx.oncomplete?.()
  }
}

function connect(fake: FakeIndexedDB): () => Promise<StudioDatabase | null> {
  return () => openStudioDatabase(fake as unknown as IDBFactory)
}

function must(result: {ok: true, history: History} | {ok: false, history: History, errors: {message: string}[]}): History {
  expect(result.ok, result.ok ? '' : result.errors.map(error => error.message).join(' ')).toBe(true)
  if (!result.ok) throw new Error('unreachable')
  return result.history
}

function drawn(): History {
  let history = openHistory(blankDraft(exercise.id), exercise)
  history = must(addNode(history, 'api', [40, 80], 'Intake', exercise))
  history = must(addNode(history, 'queue', [310, 80], 'Urgent jobs', exercise))
  const [api, queue] = history.present.nodes
  history = must(addGroup(history, 'Ingress', [api.id], exercise))
  history = must(addNote(history, 'Retry later', [12, 240], exercise))
  history = must(setViewport(history, {x: 40, y: -8, zoom: 1.2}, exercise))
  const noted = history.present
  void queue
  void noted
  return history
}

function withWords(document: StudioDraft, assumptions: string[], decision: string): StudioDraft {
  const next = structuredClone(document)
  next.assumptions = assumptions
  next.decision = decision
  const result = parseDraft(next, {exercise})
  if (!result.ok) throw new Error(result.errors.map(error => error.message).join(' '))
  return result.document
}

async function flush() {
  for (let step = 0; step < 8; step += 1) await Promise.resolve()
}

function label(phase: SavePhase, failure: SaveFailure | null) {
  return saveLabel(phase, failure)
}

async function open(fake: FakeIndexedDB, rubricVersion = 1) {
  return DraftSession.open(connect(fake), exercise, rubricVersion)
}

test('studio storage does not use the practice key', () => {
  expect(STUDIO_DB_NAME).toBe('algo-dojo-studio')
  expect(STUDIO_DB_NAME).not.toBe('algo-dojo:v1')
  const root = fileURLToPath(new URL('../../src/studio', import.meta.url))
  const files: string[] = []
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, {withFileTypes: true})) {
      const path = join(dir, entry.name)
      if (entry.isDirectory()) walk(path)
      else files.push(path)
    }
  }
  walk(root)
  const source = files.map(path => readFileSync(path, 'utf8')).join('\n')
  expect(source).not.toContain('algo-dojo:v1')
  expect(source).not.toContain('practice/storage')
  expect(source).not.toContain('practice/backup')
})

test('a reload restores the document, including layout and version identifiers', async () => {
  const fake = new FakeIndexedDB()
  const history = drawn()
  const document = withWords(history.present, ['Assumption one.'], 'Decision text.')
  const session = await open(fake)
  await session.settle(document)
  expect(label(session.phase, session.failure)).toBe('Saved locally')
  session.close()

  const restored = await open(fake)
  expect(restored.exportText()).toBe(serializeDraft(document))
  const again = JSON.parse(restored.exportText()) as StudioDraft
  expect(again.schemaVersion).toBe(document.schemaVersion)
  expect(again.exerciseId).toBe('notifications')
  expect(again.exerciseVersion).toBe(document.exerciseVersion)
  expect(again.revision).toBe(document.revision)
  expect(again.view.groups.map(group => group.label)).toEqual(['Ingress'])
  expect(again.view.notes.map(note => note.text)).toEqual(['Retry later'])
  expect(again.view.viewport).toEqual({x: 40, y: -8, zoom: 1.2})
  expect(again.view.positions[again.nodes[0].id]).toEqual([40, 80])
  expect(again.assumptions).toEqual(['Assumption one.'])
  expect(again.decision).toBe('Decision text.')
  expect(fake.opened.every(name => name === STUDIO_DB_NAME)).toBe(true)
  restored.close()
})

test('Saved locally waits until the transaction commits', async () => {
  const fake = new FakeIndexedDB()
  let release = () => {}
  fake.hold = new Promise<void>(resolve => {
    release = resolve
  })
  const session = await open(fake)
  const document = drawn().present
  const pending = session.settle(document)
  await flush()
  expect(session.phase).toBe('saving')
  expect(label(session.phase, session.failure)).toBe('Saving')
  expect(label(session.phase, session.failure)).not.toBe('Saved locally')
  expect(fake.peek('drafts', 'notifications')).toBeUndefined()
  release()
  await pending
  expect(label(session.phase, session.failure)).toBe('Saved locally')
  expect(JSON.parse(JSON.stringify(fake.peek('drafts', 'notifications')))).toMatchObject({
    exerciseId: 'notifications',
    rubricVersion: 1,
  })
  session.close()
})

test('a cancelled import and an invalid edge leave the active draft', async () => {
  const fake = new FakeIndexedDB()
  const session = await open(fake)
  const document = drawn().present
  await session.settle(document)
  const before = session.exportText()
  const replacement = withWords(document, ['Assumption one.'], 'Decision text.')
  let asked = false
  const cancelled = session.importText(serializeDraft(replacement), () => {
    asked = true
    return false
  })
  expect(cancelled).toEqual({outcome: 'cancelled'})
  expect(asked).toBe(true)
  expect(session.exportText()).toBe(before)
  expect(serializeDraft((fake.peek('drafts', 'notifications') as {document: StudioDraft}).document)).toBe(before)

  const broken = structuredClone(document)
  broken.edges.push({id: 'e9', from: broken.nodes[0].id, to: 'missing', operation: 'enqueue'})
  asked = false
  const rejected = session.importText(JSON.stringify(broken), () => {
    asked = true
    return true
  })
  expect(rejected).toEqual({outcome: 'rejected', reason: 'invalid'})
  expect(asked).toBe(false)
  expect(session.exportText()).toBe(before)
  expect(session.importNote).toBe('That backup was not used.')

  const future = structuredClone(document)
  future.schemaVersion = 2
  const blocked = session.importText(JSON.stringify(future), () => {
    throw new Error('future backup must not ask to replace')
  })
  expect(blocked).toEqual({outcome: 'rejected', reason: 'future'})
  expect(session.exportText()).toBe(before)
  expect(proposeBackup(JSON.stringify(future), exercise).ok).toBe(false)
  session.close()
})

test('a quota failure keeps the draft and a retry can store it', async () => {
  const fake = new FakeIndexedDB()
  const session = await open(fake)
  const document = withWords(drawn().present, ['Assumption one.'], 'Decision text.')
  fake.quota = true
  await session.settle(document)
  expect(session.failure).toBe('quota')
  expect(session.phase).not.toBe('saved')
  expect(label(session.phase, session.failure)).toBe('Unsaved')
  expect(session.exportText()).toBe(serializeDraft(document))
  expect(fake.peek('drafts', 'notifications')).toBeUndefined()
  fake.quota = false
  await session.retry()
  expect(label(session.phase, session.failure)).toBe('Saved locally')
  expect(serializeDraft((fake.peek('drafts', 'notifications') as {document: StudioDraft}).document)).toBe(serializeDraft(document))
  session.close()
})

test('blocked storage keeps the draft until a retry can open the database', async () => {
  const fake = new FakeIndexedDB()
  fake.blockOpen = true
  const session = await open(fake)
  const document = drawn().present
  expect(session.failure).toBe('blocked')
  await session.settle(document)
  expect(session.failure).toBe('blocked')
  expect(session.phase).not.toBe('saved')
  expect(session.exportText()).toBe(serializeDraft(document))
  expect(fake.peek('drafts', 'notifications')).toBeUndefined()
  fake.blockOpen = false
  await session.retry()
  expect(session.phase).toBe('saved')
  expect(serializeDraft((fake.peek('drafts', 'notifications') as {document: StudioDraft}).document)).toBe(serializeDraft(document))
  session.close()
})

test('an older revision does not overwrite a newer one and both stay recoverable', async () => {
  const fake = new FakeIndexedDB()
  const base = drawn().present
  const first = await open(fake)
  await first.settle(base)
  const second = await open(fake)
  expect(second.exportText()).toBe(serializeDraft(base))
  const newer = must(addNode(openHistory(base, exercise), 'worker', [80, 200], 'Sender', exercise)).present
  const stale = must(addNote(openHistory(base, exercise), 'From the old tab', [8, 8], exercise)).present
  expect(newer.revision).toBe(stale.revision)
  expect(serializeDraft(newer)).not.toBe(serializeDraft(stale))
  await first.settle(newer)
  await second.settle(stale)
  expect(second.failure).toBe('conflict')
  expect(second.phase).not.toBe('saved')
  expect(label(second.phase, second.failure)).not.toBe('Saved locally')
  expect(second.exportText()).toBe(serializeDraft(stale))
  expect(serializeDraft((fake.peek('drafts', 'notifications') as {document: StudioDraft}).document)).toBe(serializeDraft(newer))
  const kept = fake.rows('kept') as {kind: string, document: StudioDraft}[]
  expect(kept.some(item => item.kind === 'conflict' && serializeDraft(item.document) === serializeDraft(stale))).toBe(true)

  const reloaded = await open(fake)
  expect(reloaded.exportText()).toBe(serializeDraft(newer))
  expect(reloaded.kept.some(item => serializeDraft(item.document) === serializeDraft(stale))).toBe(true)
  first.close()
  second.close()
  reloaded.close()
})

test('undo saves the older document from the same tab', async () => {
  const fake = new FakeIndexedDB()
  const session = await open(fake)
  let history = drawn()
  const queue = history.present.nodes[1]
  const start = history.present.view.positions[queue.id]
  history = endGesture(must(previewPositions(history, [{id: queue.id, position: [start[0] + 120, start[1] + 48]}], exercise)), exercise)
  await session.settle(history.present)
  const moved = history.present
  const undone = undo(history)
  expect(undone.present.revision).toBeLessThan(moved.revision)
  await session.settle(undone.present)
  session.close()
  const restored = await open(fake)
  expect(restored.exportText()).toBe(serializeDraft(undone.present))
  expect(restored.exportText()).not.toBe(serializeDraft(moved))
  restored.close()
})

test('a rubric change keeps the older draft instead of deleting it', async () => {
  const fake = new FakeIndexedDB()
  const original = withWords(drawn().present, ['Assumption one.'], 'Decision text.')
  const session = await open(fake, 1)
  await session.settle(original)
  session.close()
  const next = await open(fake, 2)
  expect(next.exportText()).toBe(serializeDraft(original))
  expect(next.rubricNote).toContain('rubric version 1')
  expect((fake.peek('drafts', 'notifications') as {rubricVersion: number}).rubricVersion).toBe(1)
  const edited = withWords(original, ['Assumption one.', 'A second assumption.'], 'Decision text.')
  await next.settle(edited)
  const active = fake.peek('drafts', 'notifications') as {rubricVersion: number, document: StudioDraft}
  expect(active.rubricVersion).toBe(2)
  expect(serializeDraft(active.document)).toBe(serializeDraft(edited))
  const kept = fake.rows('kept') as {kind: string, rubricVersion: number, document: StudioDraft}[]
  expect(kept.some(item => item.kind === 'rubric' && item.rubricVersion === 1 && serializeDraft(item.document) === serializeDraft(original))).toBe(true)
  next.close()
  const reloaded = await open(fake, 2)
  expect(reloaded.exportText()).toBe(serializeDraft(edited))
  expect(reloaded.kept.some(item => item.rubricVersion === 1 && serializeDraft(item.document) === serializeDraft(original))).toBe(true)
  reloaded.close()
})

test('an unreadable stored record is not replaced', async () => {
  const fake = new FakeIndexedDB()
  const stored = {exerciseId: 'notifications', rubricVersion: 1, document: {schemaVersion: 99}}
  fake.seed('drafts', 'notifications', stored)
  const session = await open(fake)
  expect(session.failure).toBe('blocked')
  expect(session.unreadable).toBe(true)
  expect(session.storedRaw).toContain('"schemaVersion":99')
  const document = drawn().present
  await session.settle(document)
  expect(session.failure).toBe('blocked')
  expect(session.phase).not.toBe('saved')
  expect(session.exportText()).toBe(serializeDraft(document))
  expect(fake.peek('drafts', 'notifications')).toEqual(stored)
  session.close()
})
