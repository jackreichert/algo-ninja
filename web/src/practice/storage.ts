import type {Archive} from './attempts'
import {parseBackup, serialize, STORAGE_KEY, importBackup, type ImportResult} from './backup'
import {drillOf, gradeSession, noteBackward, startSession} from './drills/session'
import type {SheetResult} from './drills/types'
import {redoSheet, type RedoRequest} from './redo'
import {
  applyRun,
  clearMarks,
  emptyState,
  revealHint,
  validUtc,
  writeDraft,
  type Language,
  type LanguageMark,
  type PracticeState,
  type RunResult,
} from './progress'

export interface StoragePort {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export type Failure = 'disabled' | 'quota' | 'failed' | 'blocked' | null

export type RedoOutcome = {
  ok: boolean
  archived: boolean
  changed: boolean
}

function isQuota(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false
  const name = 'name' in error ? String(error.name) : ''
  const code = 'code' in error ? (error as {code?: unknown}).code : undefined
  return name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED' || code === 22 || code === 1014
}

function knownLanguage(lang: string): lang is Language {
  return lang === 'py' || lang === 'js'
}

export class PracticeStore {
  state: PracticeState = emptyState()
  failure: Failure = null
  private storage: StoragePort | null = null

  constructor(private readonly knownIds: ReadonlySet<string>) {}

  static open(storage: StoragePort | null, knownIds: ReadonlySet<string>): PracticeStore {
    const store = new PracticeStore(knownIds)
    if (!storage) {
      store.failure = 'disabled'
      return store
    }
    let raw: string | null
    try {
      raw = storage.getItem(STORAGE_KEY)
    } catch {
      store.failure = 'disabled'
      return store
    }
    if (raw == null || raw === '') {
      store.storage = storage
      return store
    }
    const parsed = parseBackup(raw, knownIds)
    // Leave an unreadable value in place. A later write must not replace a future or malformed backup.
    if (!parsed.ok) {
      store.failure = parsed.reason === 'version' ? 'blocked' : 'failed'
      return store
    }
    store.storage = storage
    store.state = parsed.state
    return store
  }

  draft(kataId: string, lang: Language): string | undefined {
    return this.state.katas[kataId]?.drafts[lang]
  }

  mark(kataId: string, lang: Language): LanguageMark | undefined {
    return this.state.katas[kataId]?.progress[lang]
  }

  hintDepth(kataId: string): number {
    return this.state.hints[kataId] ?? 0
  }

  archivesFor(kataId: string, lang: Language): Archive[] {
    return this.state.archives.filter(item => item.kata === kataId && item.lang === lang)
  }

  drill() {
    return drillOf(this.state)
  }

  startDrill(katas: {id: string, minutes: number}[], lang: Language, timed: boolean, at: string) {
    if (!knownLanguage(lang) || !validUtc(at)) return
    if (katas.length < 1 || katas.length > 2) return
    if (new Set(katas.map(item => item.id)).size !== katas.length) return
    if (katas.some(item => !this.knownIds.has(item.id) || !Number.isInteger(item.minutes) || item.minutes < 0)) return
    const next = startSession(this.state, {katas, lang, timed, at})
    if (next === this.state) return
    this.state = next
    this.persist()
  }

  // Records the round on the drill only. It does not call the single-kata writer.
  gradeDrill(results: readonly SheetResult[], now: Date) {
    const allowed = results.every(item =>
      item.outcome === 'passed' || item.outcome === 'failed' || item.outcome === 'incomplete')
    if (!allowed) return
    const next = gradeSession(this.state, results, now)
    if (next === this.state) return
    this.state = next
    this.persist()
  }

  recordAnomaly(at: string, minutes: number) {
    if (!validUtc(at)) return
    const next = noteBackward(this.state, at, minutes)
    if (next === this.state) return
    this.state = next
    this.persist()
  }

  exportText(): string {
    return serialize(this.state)
  }

  setDraft(kataId: string, lang: Language, text: string) {
    if (!this.knownIds.has(kataId) || !knownLanguage(lang)) return
    const next = writeDraft(this.state, kataId, lang, text)
    if (next === this.state) return
    this.state = next
    this.persist()
  }

  recordRun(kataId: string, lang: Language, run: RunResult) {
    if (!this.knownIds.has(kataId) || !knownLanguage(lang)) return
    const next = applyRun(this.state, kataId, lang, run)
    if (next === this.state) return
    this.state = next
    this.persist()
  }

  reveal(kataId: string) {
    if (!this.knownIds.has(kataId)) return
    const next = revealHint(this.state, kataId)
    if (next === this.state) return
    this.state = next
    this.persist()
  }

  clear(kataId: string, lang: Language) {
    if (!this.knownIds.has(kataId) || !knownLanguage(lang)) return
    const next = clearMarks(this.state, kataId, lang)
    if (next === this.state) return
    this.state = next
    this.persist()
  }

  // Write the proposed archive and stub together. A failed write leaves both alone.
  redo(request: RedoRequest): RedoOutcome {
    if (!this.knownIds.has(request.kataId) || !knownLanguage(request.lang)) {
      return {ok: false, archived: false, changed: false}
    }
    const plan = redoSheet(this.state, request)
    if (!plan.changed) return {ok: true, archived: false, changed: false}
    if (!this.commit(plan.state)) return {ok: false, archived: false, changed: false}
    return {ok: true, archived: plan.archived, changed: true}
  }

  importText(raw: string, confirm: () => boolean): ImportResult {
    const result = importBackup(this.state, raw, this.knownIds, confirm)
    if (result.outcome !== 'replaced') return result
    this.state = result.state
    this.persist()
    return result
  }

  // Writes the in-memory record again. A blocked or missing store cannot replace what is already there.
  retrySave(): Failure {
    this.persist()
    return this.failure
  }

  private persist() {
    if (!this.storage) {
      if (this.failure === null) this.failure = 'disabled'
      return
    }
    try {
      this.storage.setItem(STORAGE_KEY, this.exportText())
      this.failure = null
    } catch (error) {
      this.failure = isQuota(error) ? 'quota' : 'failed'
    }
  }

  private commit(next: PracticeState): boolean {
    if (!this.storage) {
      if (this.failure === null) this.failure = 'disabled'
      return false
    }
    const raw = serialize(next)
    // Refuse a record this page could not load again. That would drop the draft on reload.
    if (!parseBackup(raw, this.knownIds).ok) {
      this.failure = 'failed'
      return false
    }
    try {
      this.storage.setItem(STORAGE_KEY, raw)
    } catch (error) {
      this.failure = isQuota(error) ? 'quota' : 'failed'
      return false
    }
    this.state = next
    this.failure = null
    return true
  }
}

export function browserStorage(): StoragePort | null {
  try {
    const storage = window.localStorage
    storage.getItem(STORAGE_KEY)
    return storage
  } catch {
    return null
  }
}
