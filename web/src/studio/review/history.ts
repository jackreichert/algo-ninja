import {STATUS_ORDER, type StatusCounts} from './session'

export type Completion = {
  id: string
  at: string
  rubricVersion: number
  counts: StatusCounts
}

export const maxBackupBytes = 2_000_000
const limit = 5000
const invalid = () => new Error('Invalid history')
const integer = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0

function validate(records: unknown): Completion[] {
  if (!Array.isArray(records) || records.length > limit) throw invalid()
  const ids = new Set<string>()
  return records.map(row => {
    if (!row || typeof row.id !== 'string' || !/^[a-f0-9-]{36}$/.test(row.id) || ids.has(row.id)
      || !integer(row.rubricVersion) || row.rubricVersion < 1
      || typeof row.at !== 'string' || !Number.isFinite(Date.parse(row.at))
      || new Date(row.at).toISOString() !== row.at) throw invalid()
    ids.add(row.id)
    const counts = {} as StatusCounts
    for (const key of STATUS_ORDER) {
      const value = row.counts?.[key]
      if (!integer(value) || value > 10000) throw invalid()
      counts[key] = value
    }
    return {id: row.id, at: row.at, rubricVersion: row.rubricVersion, counts}
  })
}

export function exportHistory(exerciseId: string, records: Completion[]) {
  return JSON.stringify({version: 1, exerciseId, records})
}

export function parseHistory(exerciseId: string, text: string): Completion[] {
  if (text.length > maxBackupBytes) throw invalid()
  const backup = JSON.parse(text)
  if (backup?.version !== 1 || backup.exerciseId !== exerciseId) throw invalid()
  return validate(backup.records)
}

export function mergeHistory(saved: Completion[], incoming: Completion[]) {
  const rows = new Map(saved.map(row => [row.id, row]))
  for (const row of incoming) {
    const prior = rows.get(row.id)
    if (prior && JSON.stringify(prior) !== JSON.stringify(row)) throw invalid()
    rows.set(row.id, row)
  }
  return validate([...rows.values()]).sort((a, b) => b.at.localeCompare(a.at))
}

// Keep draft database v1 readable by older releases. Serialize read-modify-write
// operations across tabs, and acknowledge changes only after transaction commit.
export async function historyFor(exerciseId: string, change?: Completion[] | 'clear'): Promise<Completion[]> {
  const storeName = 'attempts'
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('algo-ninja-studio-history', 1)
    request.onupgradeneeded = () => request.result.createObjectStore(storeName)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  try {
    return await new Promise<Completion[]>((resolve, reject) => {
      const tx = db.transaction(storeName, change ? 'readwrite' : 'readonly')
      const store = tx.objectStore(storeName)
      let result: Completion[] = []
      tx.oncomplete = () => resolve(result)
      tx.onabort = () => reject(tx.error ?? invalid())
      if (change === 'clear') {
        store.delete(exerciseId)
        return
      }
      const read = store.get(exerciseId)
      read.onsuccess = () => {
        try {
          const saved = validate(read.result === undefined ? [] : read.result)
          result = change ? mergeHistory(saved, change) : saved
          if (change) store.put(result, exerciseId)
        } catch {
          tx.abort()
        }
      }
    })
  } finally {
    db.close()
  }
}
