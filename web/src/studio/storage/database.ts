import {parseDraft, serializeDraft, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {isPlainObject} from '../../../studio-core/model/safety.mjs'

// Studio drafts stay in this database. Practice progress uses a separate localStorage key.
export const STUDIO_DB_NAME = 'algo-dojo-studio'
const DB_VERSION = 1
const DRAFTS = 'drafts'
const KEPT = 'kept'

export type SaveFailure = 'quota' | 'blocked' | 'failed' | 'conflict'

export type DraftRecord = {
  exerciseId: string
  rubricVersion: number
  document: StudioDraft
}

export type KeptRecord = {
  id: string
  exerciseId: string
  kind: 'conflict' | 'rubric'
  rubricVersion: number
  document: StudioDraft
}

export type CommitInput = {
  exerciseId: string
  baseRevision: number
  replace: boolean
  record: DraftRecord
}

export type CommitResult =
  | {ok: true}
  | {ok: false, reason: SaveFailure, active?: DraftRecord}

export type ReadResult =
  | {status: 'empty'}
  | {status: 'ready', record: DraftRecord}
  | {status: 'unreadable', raw: string}

export interface StudioDatabase {
  commit(input: CommitInput): Promise<CommitResult>
  read(exerciseId: string): Promise<ReadResult>
  listKept(exerciseId: string): Promise<KeptRecord[]>
  close(): void
}

type Decision = {
  result: CommitResult
  keep: KeptRecord[]
  write: DraftRecord | null
}

function isQuota(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false
  const name = 'name' in error ? String(error.name) : ''
  const code = 'code' in error ? (error as {code?: unknown}).code : undefined
  return name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED' || code === 22 || code === 1014
}

function reasonOf(error: unknown): 'quota' | 'failed' {
  return isQuota(error) ? 'quota' : 'failed'
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 1
}

function keptId(): string {
  const uuid = globalThis.crypto?.randomUUID?.()
  if (uuid) return uuid
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

function readRecord(value: unknown): {ok: true, record: DraftRecord} | {ok: false} {
  if (!isPlainObject(value)) return {ok: false}
  if (typeof value.exerciseId !== 'string') return {ok: false}
  if (!isPositiveInteger(value.rubricVersion)) return {ok: false}
  const parsed = parseDraft(value.document)
  if (!parsed.ok || parsed.document.exerciseId !== value.exerciseId) return {ok: false}
  return {
    ok: true,
    record: {
      exerciseId: value.exerciseId,
      rubricVersion: value.rubricVersion,
      document: parsed.document,
    },
  }
}

function interpret(value: unknown): ReadResult {
  if (value === undefined) return {status: 'empty'}
  const record = readRecord(value)
  if (record.ok) return {status: 'ready', record: record.record}
  let raw = ''
  try {
    raw = JSON.stringify(value)
  } catch {
    raw = ''
  }
  return {status: 'unreadable', raw}
}

function cloneRecord(record: DraftRecord): DraftRecord {
  return {
    exerciseId: record.exerciseId,
    rubricVersion: record.rubricVersion,
    document: structuredClone(record.document),
  }
}

function keepCopy(record: DraftRecord, kind: KeptRecord['kind']): KeptRecord {
  const copy = cloneRecord(record)
  return {
    id: keptId(),
    exerciseId: copy.exerciseId,
    kind,
    rubricVersion: copy.rubricVersion,
    document: copy.document,
  }
}

function sameDocument(left: StudioDraft, right: StudioDraft): boolean {
  return serializeDraft(left) === serializeDraft(right)
}

// The lock is the revision this tab last read or wrote. Undo saves a lower revision
// number, so comparing the draft's own revision would reject that tab's undo.
function planCommit(existing: unknown, input: CommitInput): Decision {
  const incoming = cloneRecord(input.record)
  if (existing === undefined) return {result: {ok: true}, keep: [], write: incoming}
  const stored = readRecord(existing)
  if (!stored.ok) return {result: {ok: false, reason: 'blocked'}, keep: [], write: null}
  const record = stored.record
  const stale = record.document.revision !== input.baseRevision
  const newerRubric = record.rubricVersion > incoming.rubricVersion
  if (!input.replace && (stale || newerRubric)) {
    return {
      result: {ok: false, reason: newerRubric && !stale ? 'blocked' : 'conflict', active: record},
      keep: [keepCopy(incoming, 'conflict')],
      write: null,
    }
  }
  const keep: KeptRecord[] = []
  if (record.rubricVersion !== incoming.rubricVersion) keep.push(keepCopy(record, 'rubric'))
  else if (input.replace && !sameDocument(record.document, incoming.document)) keep.push(keepCopy(record, 'conflict'))
  return {result: {ok: true}, keep, write: incoming}
}

function requestDatabase(factory: IDBFactory): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    let request: IDBOpenDBRequest
    try {
      request = factory.open(STUDIO_DB_NAME, DB_VERSION)
    } catch (error) {
      reject(error)
      return
    }
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(DRAFTS)) db.createObjectStore(DRAFTS, {keyPath: 'exerciseId'})
      if (!db.objectStoreNames.contains(KEPT)) db.createObjectStore(KEPT, {keyPath: 'id'})
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('IndexedDB open failed.'))
    request.onblocked = () => reject(new Error('IndexedDB open is blocked.'))
  })
}

class IndexedDrafts implements StudioDatabase {
  constructor(private readonly db: IDBDatabase) {}

  commit(input: CommitInput): Promise<CommitResult> {
    return new Promise(resolve => {
      let planned: CommitResult = {ok: false, reason: 'failed'}
      let aborted: SaveFailure | null = null
      let finished = false
      const finish = (result: CommitResult) => {
        if (finished) return
        finished = true
        resolve(result)
      }
      const tx = this.db.transaction([DRAFTS, KEPT], 'readwrite')
      const drafts = tx.objectStore(DRAFTS)
      const kept = tx.objectStore(KEPT)
      // put() succeeds before the transaction commits. Saved means oncomplete.
      tx.oncomplete = () => finish(planned)
      tx.onabort = () => finish({ok: false, reason: aborted ?? reasonOf(tx.error)})
      tx.onerror = () => {}
      const get = drafts.get(input.exerciseId)
      get.onerror = () => {
        aborted = reasonOf(get.error)
      }
      get.onsuccess = () => {
        const decision = planCommit(get.result, input)
        planned = decision.result
        if (!decision.write && decision.keep.length === 0) return
        try {
          for (const copy of decision.keep) kept.put(copy)
          if (decision.write) drafts.put(decision.write)
        } catch (error) {
          aborted = reasonOf(error)
          planned = {ok: false, reason: aborted}
          try {
            tx.abort()
          } catch {
            finish(planned)
          }
        }
      }
    })
  }

  read(exerciseId: string): Promise<ReadResult> {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([DRAFTS], 'readonly')
      const get = tx.objectStore(DRAFTS).get(exerciseId)
      let value: unknown
      get.onsuccess = () => {
        value = get.result
      }
      tx.oncomplete = () => resolve(interpret(value))
      tx.onabort = () => reject(tx.error ?? new Error('Could not read the studio draft.'))
      tx.onerror = () => {}
    })
  }

  listKept(exerciseId: string): Promise<KeptRecord[]> {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([KEPT], 'readonly')
      const get = tx.objectStore(KEPT).getAll()
      let rows: KeptRecord[] = []
      get.onsuccess = () => {
        const values = Array.isArray(get.result) ? get.result : []
        rows = values.filter((item: KeptRecord) => item.exerciseId === exerciseId)
      }
      tx.oncomplete = () => resolve(rows)
      tx.onabort = () => reject(tx.error ?? new Error('Could not read recoverable drafts.'))
      tx.onerror = () => {}
    })
  }

  close() {
    this.db.close()
  }
}

export function browserFactory(): IDBFactory | null {
  try {
    return window.indexedDB ?? null
  } catch {
    return null
  }
}

export async function openStudioDatabase(factory?: IDBFactory | null): Promise<StudioDatabase | null> {
  const source = factory === undefined ? browserFactory() : factory
  if (!source) return null
  try {
    return new IndexedDrafts(await requestDatabase(source))
  } catch {
    return null
  }
}
