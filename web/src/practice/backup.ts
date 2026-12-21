import type {Archive} from './attempts'
import {
  hasDrill,
  type ClockAnomaly,
  type DrillRecord,
  type DrillRound,
  type DrillSession,
  type SheetResult,
} from './drills/types'
import {
  LANGUAGES,
  hasPractice,
  validUtc,
  type KataPractice,
  type Language,
  type LanguageMark,
  type PracticeState,
} from './progress'

export const STORAGE_KEY = 'algo-dojo:v1'
export const MAX_BACKUP_CHARS = 1_500_000
export const MAX_DRAFT_CHARS = 100_000
export const MAX_SOLVES = 10_000

export type RejectReason = 'json' | 'version' | 'structure' | 'type' | 'id' | 'language' | 'date' | 'size' | 'count'

export type ImportResult = {
  outcome: 'replaced' | 'cancelled' | 'rejected'
  reason?: RejectReason
  state: PracticeState
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function fail(reason: RejectReason): {ok: false, reason: RejectReason} {
  return {ok: false, reason}
}

function readMark(value: unknown): {ok: true, mark: LanguageMark} | {ok: false, reason: RejectReason} {
  if (!isRecord(value)) return fail('structure')
  if (Object.keys(value).some(key => key !== 'passed' && key !== 'solves' && key !== 'solvedAt')) return fail('structure')
  if (typeof value.passed !== 'boolean') return fail('type')
  if (typeof value.solves !== 'number' || !Number.isInteger(value.solves) || value.solves < 0 || value.solves > MAX_SOLVES) {
    return fail('count')
  }
  if (!('solvedAt' in value)) {
    if (value.passed) return fail('date')
    return {ok: true, mark: {passed: value.passed, solves: value.solves}}
  }
  if (typeof value.solvedAt !== 'string' || !validUtc(value.solvedAt)) return fail('date')
  return {ok: true, mark: {passed: value.passed, solves: value.solves, solvedAt: value.solvedAt}}
}

function readLanguageMap<T>(
  value: unknown,
  read: (entry: unknown) => {ok: true, value: T} | {ok: false, reason: RejectReason},
): {ok: true, value: Partial<Record<Language, T>>} | {ok: false, reason: RejectReason} {
  if (!isRecord(value)) return fail('structure')
  const out: Partial<Record<Language, T>> = {}
  for (const key of Object.keys(value)) {
    if (key !== 'py' && key !== 'js') return fail('language')
    const entry = read(value[key])
    if (!entry.ok) return entry
    out[key] = entry.value
  }
  return {ok: true, value: out}
}

function readHints(value: unknown, knownIds: ReadonlySet<string>):
  {ok: true, hints: Record<string, number>} | {ok: false, reason: RejectReason} {
  if (!isRecord(value)) return fail('structure')
  const hints: Record<string, number> = {}
  for (const id of Object.keys(value)) {
    if (!/^\d{2}$/.test(id) || !knownIds.has(id)) return fail('id')
    const depth = value[id]
    if (typeof depth !== 'number' || !Number.isInteger(depth) || depth < 1 || depth > 3) return fail('count')
    hints[id] = depth
  }
  return {ok: true, hints}
}

function readDraft(value: unknown): {ok: true, value: string} | {ok: false, reason: RejectReason} {
  if (typeof value !== 'string') return fail('type')
  if (value.length > MAX_DRAFT_CHARS) return fail('size')
  return {ok: true, value}
}

const ARCHIVE_KEYS = new Set(['kata', 'lang', 'at', 'source', 'passed', 'hints', 'minutes'])

function readMinutes(value: unknown): {ok: true, minutes?: number} | {ok: false, reason: RejectReason} {
  if (value === undefined) return {ok: true}
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return fail('count')
  return {ok: true, minutes: value}
}

function readArchive(value: unknown, knownIds: ReadonlySet<string>):
  {ok: true, archive: Archive} | {ok: false, reason: RejectReason} {
  if (!isRecord(value)) return fail('structure')
  if (Object.keys(value).some(key => !ARCHIVE_KEYS.has(key))) return fail('structure')
  if (typeof value.kata !== 'string' || !/^\d{2}$/.test(value.kata) || !knownIds.has(value.kata)) return fail('id')
  if (value.lang !== 'py' && value.lang !== 'js') return fail('language')
  if (typeof value.at !== 'string' || !validUtc(value.at)) return fail('date')
  if (typeof value.passed !== 'boolean') return fail('type')
  if (typeof value.hints !== 'number' || !Number.isInteger(value.hints) || value.hints < 0 || value.hints > 3) {
    return fail('count')
  }
  const source = readDraft(value.source)
  if (!source.ok) return source
  const minutes = readMinutes(value.minutes)
  if (!minutes.ok) return minutes
  const archive: Archive = {
    kata: value.kata,
    lang: value.lang,
    at: value.at,
    source: source.value,
    passed: value.passed,
    hints: value.hints,
  }
  if (minutes.minutes !== undefined) archive.minutes = minutes.minutes
  return {ok: true, archive}
}

function readArchives(value: unknown, knownIds: ReadonlySet<string>):
  {ok: true, archives: Archive[]} | {ok: false, reason: RejectReason} {
  if (!Array.isArray(value)) return fail('structure')
  const archives: Archive[] = []
  for (const entry of value) {
    const archive = readArchive(entry, knownIds)
    if (!archive.ok) return archive
    archives.push(archive.archive)
  }
  return {ok: true, archives}
}

const SESSION_KEYS = new Set(['kata_ids', 'started_at', 'budget_minutes', 'timed', 'lang'])
const ROUND_KEYS = new Set(['kata_ids', 'started_at', 'elapsed_minutes', 'budget_minutes', 'timed', 'lang', 'results'])
const RESULT_KEYS = new Set(['kata_id', 'outcome'])
const ANOMALY_KEYS = new Set(['at', 'kind', 'elapsed_minutes'])

function readKataIds(value: unknown, knownIds: ReadonlySet<string>):
  {ok: true, ids: string[]} | {ok: false, reason: RejectReason} {
  if (!Array.isArray(value) || value.length < 1 || value.length > 2) return fail('structure')
  const ids: string[] = []
  for (const item of value) {
    if (typeof item !== 'string' || !/^\d{2}$/.test(item) || !knownIds.has(item)) return fail('id')
    ids.push(item)
  }
  if (new Set(ids).size !== ids.length) return fail('id')
  return {ok: true, ids}
}

function readBudget(timed: boolean, value: unknown):
  {ok: true, budget: number | null} | {ok: false, reason: RejectReason} {
  if (!timed) {
    if (value !== null) return fail('type')
    return {ok: true, budget: null}
  }
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) return fail('count')
  return {ok: true, budget: value}
}

function readFinite(value: unknown): {ok: true, minutes: number} | {ok: false, reason: RejectReason} {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fail('count')
  return {ok: true, minutes: value}
}

function readSession(value: unknown, knownIds: ReadonlySet<string>):
  {ok: true, session: DrillSession | null} | {ok: false, reason: RejectReason} {
  if (value === null) return {ok: true, session: null}
  if (!isRecord(value)) return fail('structure')
  if (Object.keys(value).some(key => !SESSION_KEYS.has(key))) return fail('structure')
  for (const key of SESSION_KEYS) if (!(key in value)) return fail('structure')
  if (typeof value.timed !== 'boolean') return fail('type')
  if (value.lang !== 'py' && value.lang !== 'js') return fail('language')
  if (typeof value.started_at !== 'string' || !validUtc(value.started_at)) return fail('date')
  const ids = readKataIds(value.kata_ids, knownIds)
  if (!ids.ok) return ids
  const budget = readBudget(value.timed, value.budget_minutes)
  if (!budget.ok) return budget
  return {
    ok: true,
    session: {
      kata_ids: ids.ids,
      started_at: value.started_at,
      budget_minutes: budget.budget,
      timed: value.timed,
      lang: value.lang,
    },
  }
}

function readResults(value: unknown, ids: readonly string[]):
  {ok: true, results: SheetResult[]} | {ok: false, reason: RejectReason} {
  if (!Array.isArray(value) || value.length !== ids.length) return fail('structure')
  const results: SheetResult[] = []
  for (let index = 0; index < ids.length; index += 1) {
    const entry = value[index]
    if (!isRecord(entry) || Object.keys(entry).some(key => !RESULT_KEYS.has(key))) return fail('structure')
    if (entry.kata_id !== ids[index]) return fail('id')
    if (entry.outcome !== 'passed' && entry.outcome !== 'failed' && entry.outcome !== 'incomplete') return fail('type')
    results.push({kata_id: ids[index], outcome: entry.outcome})
  }
  return {ok: true, results}
}

function readRound(value: unknown, knownIds: ReadonlySet<string>):
  {ok: true, round: DrillRound} | {ok: false, reason: RejectReason} {
  if (!isRecord(value)) return fail('structure')
  if (Object.keys(value).some(key => !ROUND_KEYS.has(key))) return fail('structure')
  for (const key of ROUND_KEYS) if (!(key in value)) return fail('structure')
  if (typeof value.timed !== 'boolean') return fail('type')
  if (value.lang !== 'py' && value.lang !== 'js') return fail('language')
  if (typeof value.started_at !== 'string' || !validUtc(value.started_at)) return fail('date')
  const ids = readKataIds(value.kata_ids, knownIds)
  if (!ids.ok) return ids
  const budget = readBudget(value.timed, value.budget_minutes)
  if (!budget.ok) return budget
  const elapsed = readFinite(value.elapsed_minutes)
  if (!elapsed.ok) return elapsed
  const results = readResults(value.results, ids.ids)
  if (!results.ok) return results
  return {
    ok: true,
    round: {
      kata_ids: ids.ids,
      started_at: value.started_at,
      elapsed_minutes: elapsed.minutes,
      budget_minutes: budget.budget,
      timed: value.timed,
      lang: value.lang,
      results: results.results,
    },
  }
}

function readAnomaly(value: unknown): {ok: true, anomaly: ClockAnomaly} | {ok: false, reason: RejectReason} {
  if (!isRecord(value) || Object.keys(value).some(key => !ANOMALY_KEYS.has(key))) return fail('structure')
  for (const key of ANOMALY_KEYS) if (!(key in value)) return fail('structure')
  if (typeof value.at !== 'string' || !validUtc(value.at)) return fail('date')
  if (value.kind !== 'backward') return fail('type')
  const elapsed = readFinite(value.elapsed_minutes)
  if (!elapsed.ok) return elapsed
  return {ok: true, anomaly: {at: value.at, kind: 'backward', elapsed_minutes: elapsed.minutes}}
}

function readDrill(value: unknown, knownIds: ReadonlySet<string>):
  {ok: true, drill: DrillRecord} | {ok: false, reason: RejectReason} {
  if (!isRecord(value)) return fail('structure')
  if (Object.keys(value).some(key => key !== 'session' && key !== 'rounds' && key !== 'anomalies')) return fail('structure')
  if (!('session' in value) || !('rounds' in value)) return fail('structure')
  const session = readSession(value.session, knownIds)
  if (!session.ok) return session
  if (!Array.isArray(value.rounds)) return fail('structure')
  const rounds: DrillRound[] = []
  for (const entry of value.rounds) {
    const round = readRound(entry, knownIds)
    if (!round.ok) return round
    rounds.push(round.round)
  }
  const anomalies: ClockAnomaly[] = []
  if ('anomalies' in value) {
    if (!Array.isArray(value.anomalies)) return fail('structure')
    for (const entry of value.anomalies) {
      const anomaly = readAnomaly(entry)
      if (!anomaly.ok) return anomaly
      anomalies.push(anomaly.anomaly)
    }
  }
  return {ok: true, drill: {session: session.session, rounds, anomalies}}
}

function readKata(value: unknown): {ok: true, kata: KataPractice} | {ok: false, reason: RejectReason} {
  if (!isRecord(value)) return fail('structure')
  if (Object.keys(value).some(key => key !== 'drafts' && key !== 'progress')) return fail('structure')
  const drafts = value.drafts === undefined
    ? {ok: true as const, value: {} as Partial<Record<Language, string>>}
    : readLanguageMap(value.drafts, readDraft)
  if (!drafts.ok) return drafts
  const progress = value.progress === undefined
    ? {ok: true as const, value: {} as Partial<Record<Language, LanguageMark>>}
    : readLanguageMap(value.progress, entry => {
      const mark = readMark(entry)
      return mark.ok ? {ok: true as const, value: mark.mark} : mark
    })
  if (!progress.ok) return progress
  return {ok: true, kata: {drafts: drafts.value, progress: progress.value}}
}

export function parseBackup(raw: string, knownIds: ReadonlySet<string>):
  {ok: true, state: PracticeState} | {ok: false, reason: RejectReason} {
  if (typeof raw !== 'string' || raw.length === 0 || raw.length > MAX_BACKUP_CHARS) return fail('size')
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return fail('json')
  }
  if (!isRecord(value)) return fail('structure')
  if (value.version !== 1) return fail('version')
  if (Object.keys(value).some(key =>
    key !== 'version' && key !== 'katas' && key !== 'hints' && key !== 'archives' && key !== 'drill')) {
    return fail('structure')
  }
  if (!isRecord(value.katas)) return fail('structure')
  const hints = value.hints === undefined ? {ok: true as const, hints: {}} : readHints(value.hints, knownIds)
  if (!hints.ok) return hints
  const archives = value.archives === undefined
    ? {ok: true as const, archives: [] as Archive[]}
    : readArchives(value.archives, knownIds)
  if (!archives.ok) return archives
  const katas: PracticeState['katas'] = {}
  for (const id of Object.keys(value.katas)) {
    if (!/^\d{2}$/.test(id) || !knownIds.has(id)) return fail('id')
    const kata = readKata(value.katas[id])
    if (!kata.ok) return kata
    if (Object.keys(kata.kata.drafts).length > 0 || Object.keys(kata.kata.progress).length > 0) katas[id] = kata.kata
  }
  let drill: DrillRecord | undefined
  if ('drill' in value) {
    const read = readDrill(value.drill, knownIds)
    if (!read.ok) return read
    if (hasDrill(read.drill)) drill = read.drill
  }
  return {
    ok: true,
    state: {version: 1, katas, hints: hints.hints, archives: archives.archives, ...(drill ? {drill} : {})},
  }
}

function archiveRecord(archive: Archive): Archive {
  return {
    kata: archive.kata,
    lang: archive.lang,
    at: archive.at,
    passed: archive.passed,
    hints: archive.hints,
    ...(archive.minutes !== undefined ? {minutes: archive.minutes} : {}),
    source: archive.source,
  }
}

function writeSession(session: DrillSession): DrillSession {
  return {
    kata_ids: [...session.kata_ids],
    started_at: session.started_at,
    budget_minutes: session.budget_minutes,
    timed: session.timed,
    lang: session.lang,
  }
}

function writeRound(round: DrillRound): DrillRound {
  return {
    kata_ids: [...round.kata_ids],
    started_at: round.started_at,
    elapsed_minutes: round.elapsed_minutes,
    budget_minutes: round.budget_minutes,
    timed: round.timed,
    lang: round.lang,
    results: round.results.map(item => ({kata_id: item.kata_id, outcome: item.outcome})),
  }
}

function writeDrill(drill: DrillRecord | undefined) {
  if (!drill || !hasDrill(drill)) return undefined
  return {
    session: drill.session ? writeSession(drill.session) : null,
    rounds: drill.rounds.map(writeRound),
    ...(drill.anomalies.length > 0
      ? {anomalies: drill.anomalies.map(item => ({
        at: item.at,
        kind: item.kind,
        elapsed_minutes: item.elapsed_minutes,
      }))}
      : {}),
  }
}

function markRecord(mark: LanguageMark): LanguageMark {
  return mark.solvedAt
    ? {passed: mark.passed, solves: mark.solves, solvedAt: mark.solvedAt}
    : {passed: mark.passed, solves: mark.solves}
}

export function serialize(state: PracticeState): string {
  const katas: Record<string, {drafts?: KataPractice['drafts'], progress?: KataPractice['progress']}> = {}
  for (const id of Object.keys(state.katas).sort()) {
    const kata = state.katas[id]
    const entry: {drafts?: KataPractice['drafts'], progress?: KataPractice['progress']} = {}
    const drafts: KataPractice['drafts'] = {}
    const progress: KataPractice['progress'] = {}
    for (const lang of LANGUAGES) {
      const text = kata.drafts[lang]
      if (text !== undefined) drafts[lang] = text
      const mark = kata.progress[lang]
      if (mark) progress[lang] = markRecord(mark)
    }
    if (Object.keys(drafts).length > 0) entry.drafts = drafts
    if (Object.keys(progress).length > 0) entry.progress = progress
    if (entry.drafts || entry.progress) katas[id] = entry
  }
  const hints: Record<string, number> = {}
  for (const id of Object.keys(state.hints).sort()) {
    const depth = state.hints[id]
    if (depth > 0) hints[id] = depth
  }
  const body: {
    version: 1
    katas: typeof katas
    hints?: Record<string, number>
    archives?: Archive[]
    drill?: ReturnType<typeof writeDrill>
  } = {
    version: 1,
    katas,
  }
  if (Object.keys(hints).length > 0) body.hints = hints
  if (state.archives.length > 0) body.archives = state.archives.map(archiveRecord)
  const drill = writeDrill(state.drill)
  if (drill) body.drill = drill
  return JSON.stringify(body, null, 2)
}

export function importBackup(
  current: PracticeState,
  raw: string,
  knownIds: ReadonlySet<string>,
  confirm: () => boolean,
): ImportResult {
  const parsed = parseBackup(raw, knownIds)
  if (!parsed.ok) return {outcome: 'rejected', reason: parsed.reason, state: current}
  if (hasPractice(current) && !confirm()) return {outcome: 'cancelled', state: current}
  return {outcome: 'replaced', state: parsed.state}
}
