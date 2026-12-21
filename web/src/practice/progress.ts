import type {Archive} from './attempts'
import {hasDrill, type DrillRecord} from './drills/types'

export const LANGUAGES = ['py', 'js'] as const
export type Language = (typeof LANGUAGES)[number]

export type LanguageMark = {
  passed: boolean
  solves: number
  solvedAt?: string
}

export type KataPractice = {
  drafts: Partial<Record<Language, string>>
  progress: Partial<Record<Language, LanguageMark>>
}

export type PracticeState = {
  version: 1
  katas: Record<string, KataPractice>
  // Hint depth is per kata and shared by both languages. Zero is omitted.
  hints: Record<string, number>
  // Oldest first. Empty until redo saves a sheet that differs from its stub.
  archives: Archive[]
  // One open drill. Absent from backups saved before drills existed.
  drill?: DrillRecord
}

export type RunKind = 'single' | 'suite' | 'example' | 'grade'

export type RunResult = {
  kind: RunKind
  current: boolean
  complete: boolean
  passed: boolean | null
  at: string | null
}

const UTC_STAMP = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?(?:Z|\+00:00)$/

export function emptyState(): PracticeState {
  return {version: 1, katas: {}, hints: {}, archives: []}
}

export function utcStamp(now: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())}T${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}+00:00`
}

export function validUtc(value: string): boolean {
  const match = UTC_STAMP.exec(value)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const hour = Number(match[4])
  const minute = Number(match[5])
  const second = Number(match[6])
  if (month < 1 || month > 12 || hour > 23 || minute > 59 || second > 59) return false
  const stamped = new Date(Date.UTC(year, month - 1, day, hour, minute, second))
  return stamped.getUTCFullYear() === year
    && stamped.getUTCMonth() === month - 1
    && stamped.getUTCDate() === day
}

export function sheetStatus(mark: LanguageMark | undefined): 'solved' | 'open' {
  if (mark && (mark.passed || mark.solves > 0)) return 'solved'
  return 'open'
}

export function hasPractice(state: PracticeState): boolean {
  if (hasDrill(state.drill)) return true
  if (state.archives.length > 0) return true
  if (Object.values(state.hints).some(depth => depth > 0)) return true
  return Object.values(state.katas).some(kata =>
    Object.keys(kata.drafts).length > 0 || Object.keys(kata.progress).length > 0)
}

function records(run: RunResult): boolean {
  if (run.kind !== 'single' || !run.current || !run.complete || run.passed === null) return false
  if (run.passed && (run.at === null || !validUtc(run.at))) return false
  return true
}

function failMark(current: LanguageMark | undefined): LanguageMark {
  return {
    passed: false,
    solves: current?.solves ?? 0,
    ...(current?.solvedAt ? {solvedAt: current.solvedAt} : {}),
  }
}

function passMark(current: LanguageMark | undefined, at: string): LanguageMark {
  return {passed: true, solves: current?.solves ?? 0, solvedAt: at}
}

function sameMark(current: LanguageMark | undefined, next: LanguageMark): boolean {
  if (!current) return false
  return current.passed === next.passed && current.solves === next.solves && current.solvedAt === next.solvedAt
}

// A complete current single-kata run updates one language.
// Example runs, suite runs, grades, and incomplete or stale results do not.
// Passing stamps solvedAt and does not increment the archived solve count.
// Failing clears passed and keeps solvedAt and the count.
export function applyRun(state: PracticeState, kataId: string, lang: Language, run: RunResult): PracticeState {
  if (!records(run)) return state
  const kata = state.katas[kataId] ?? {drafts: {}, progress: {}}
  const current = kata.progress[lang]
  const nextMark = run.passed ? passMark(current, run.at as string) : failMark(current)
  if (sameMark(current, nextMark)) return state
  return {
    ...state,
    katas: {
      ...state.katas,
      [kataId]: {drafts: kata.drafts, progress: {...kata.progress, [lang]: nextMark}},
    },
  }
}

export function revealHint(state: PracticeState, kataId: string): PracticeState {
  const current = state.hints[kataId] ?? 0
  if (current >= 3) return state
  return {...state, hints: {...state.hints, [kataId]: current + 1}}
}

export function writeDraft(state: PracticeState, kataId: string, lang: Language, text: string): PracticeState {
  const kata = state.katas[kataId] ?? {drafts: {}, progress: {}}
  if (kata.drafts[lang] === text) return state
  return {
    ...state,
    katas: {
      ...state.katas,
      [kataId]: {drafts: {...kata.drafts, [lang]: text}, progress: kata.progress},
    },
  }
}

// Clear removes the passed flag, the archived solve count, and the timestamp.
// It is not Redo. Redo would archive a passed sheet and leave the kata solved.
export function clearMarks(state: PracticeState, kataId: string, lang: Language): PracticeState {
  const kata = state.katas[kataId]
  if (!kata?.progress[lang]) return state
  const progress = {...kata.progress}
  delete progress[lang]
  if (Object.keys(progress).length === 0 && Object.keys(kata.drafts).length === 0) {
    const katas = {...state.katas}
    delete katas[kataId]
    return {...state, katas}
  }
  return {
    ...state,
    katas: {...state.katas, [kataId]: {drafts: kata.drafts, progress}},
  }
}
