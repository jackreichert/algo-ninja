import type {Archive} from './attempts'
import {validUtc, type LanguageMark, type PracticeState} from './progress'

export type RedoRequest = {
  kataId: string
  lang: 'py' | 'js'
  text: string
  stub: string
  at: string
  minutes?: number
}

export type RedoPlan = {
  state: PracticeState
  archived: boolean
  changed: boolean
}

function closeHints(hints: PracticeState['hints'], kataId: string): PracticeState['hints'] {
  if ((hints[kataId] ?? 0) === 0) return hints
  const next = {...hints}
  delete next[kataId]
  return next
}

function cleared(mark: LanguageMark | undefined, countThisPass: boolean): LanguageMark {
  return {
    passed: false,
    solves: (mark?.solves ?? 0) + (countThisPass ? 1 : 0),
    ...(mark?.solvedAt ? {solvedAt: mark.solvedAt} : {}),
  }
}

function drillMinutes(minutes: number | undefined): number | undefined {
  if (minutes === undefined || !Number.isFinite(minutes) || minutes < 0) return undefined
  return minutes
}

// The live sheet is archived only when it differs from the stub. Passed, solves,
// solvedAt, the stub, and the shared hint depth are one proposed record.
export function redoSheet(state: PracticeState, request: RedoRequest): RedoPlan {
  const kata = state.katas[request.kataId] ?? {drafts: {}, progress: {}}
  const mark = kata.progress[request.lang]
  const depth = state.hints[request.kataId] ?? 0
  const differs = request.text !== request.stub
  const passed = mark?.passed === true
  if (!differs && !passed && depth === 0) return {state, archived: false, changed: false}
  // An archive without a UTC time cannot be reloaded. Leave the sheet in place.
  if (differs && !validUtc(request.at)) return {state, archived: false, changed: false}

  let archives = state.archives
  let archived = false
  let drafts = kata.drafts
  let progress = kata.progress
  if (differs) {
    const record: Archive = {
      kata: request.kataId,
      lang: request.lang,
      at: request.at,
      source: request.text,
      passed,
      hints: depth,
    }
    const minutes = drillMinutes(request.minutes)
    if (minutes !== undefined) record.minutes = minutes
    archives = [...state.archives, record]
    archived = true
    drafts = {...kata.drafts, [request.lang]: request.stub}
    progress = {...kata.progress, [request.lang]: cleared(mark, passed)}
  } else if (passed) {
    progress = {...kata.progress, [request.lang]: cleared(mark, false)}
  }

  const katas = differs || passed
    ? {...state.katas, [request.kataId]: {drafts, progress}}
    : state.katas
  return {
    archived,
    changed: true,
    state: {...state, archives, hints: closeHints(state.hints, request.kataId), katas},
  }
}
