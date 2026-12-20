import {elapsedMinutes, roundMinutes} from '../clock'
import type {Language, PracticeState} from '../progress'
import type {ClockAnomaly, DrillRecord, DrillRound, DrillSession, SheetOutcome, SheetResult} from './types'

export const EMPTY_DRILL: DrillRecord = {session: null, rounds: [], anomalies: []}

const OUTCOMES = new Set<SheetOutcome>(['passed', 'failed', 'incomplete'])

export function drillOf(state: PracticeState): DrillRecord {
  return state.drill ?? EMPTY_DRILL
}

export function drillBudget(minutes: readonly number[], timed: boolean): number | null {
  if (!timed) return null
  if (minutes.length === 2) return Math.min(45, minutes[0] + minutes[1])
  return minutes[0]
}

export type StartDrill = {
  katas: {id: string, minutes: number}[]
  lang: Language
  timed: boolean
  at: string
}

export function startSession(state: PracticeState, request: StartDrill): PracticeState {
  const ids = request.katas.map(item => item.id)
  if (ids.length < 1 || ids.length > 2) return state
  if (new Set(ids).size !== ids.length) return state
  const session: DrillSession = {
    kata_ids: ids,
    started_at: request.at,
    budget_minutes: drillBudget(request.katas.map(item => item.minutes), request.timed),
    timed: request.timed,
    lang: request.lang,
  }
  return {
    ...state,
    drill: {session, rounds: state.drill?.rounds ?? [], anomalies: []},
  }
}

function sheetOutcome(value: string | undefined): SheetOutcome {
  if (value && OUTCOMES.has(value as SheetOutcome)) return value as SheetOutcome
  return 'incomplete'
}

function makeRound(session: DrillSession, results: readonly SheetResult[], now: Date): DrillRound | null {
  const elapsed = roundMinutes(elapsedMinutes(session.started_at, now))
  if (!Number.isFinite(elapsed)) return null
  const byId = new Map(results.map(item => [item.kata_id, item.outcome]))
  return {
    kata_ids: [...session.kata_ids],
    started_at: session.started_at,
    elapsed_minutes: elapsed,
    budget_minutes: session.budget_minutes,
    timed: session.timed,
    lang: session.lang,
    results: session.kata_ids.map(kata_id => ({kata_id, outcome: sheetOutcome(byId.get(kata_id))})),
  }
}

// The returned state shares katas, hints, and archives with the input.
// A drill grade must not be able to change a solved mark.
export function gradeSession(state: PracticeState, results: readonly SheetResult[], now: Date): PracticeState {
  const drill = state.drill
  if (!drill?.session) return state
  const round = makeRound(drill.session, results, now)
  if (!round) return state
  return {...state, drill: {...drill, rounds: [...drill.rounds, round]}}
}

const MAX_CLOCK_ANOMALIES = 32

export function noteBackward(state: PracticeState, at: string, minutes: number): PracticeState {
  const drill = state.drill
  if (!drill?.session || !Number.isFinite(minutes)) return state
  const anomaly: ClockAnomaly = {at, kind: 'backward', elapsed_minutes: roundMinutes(minutes)}
  const anomalies = [...drill.anomalies, anomaly].slice(-MAX_CLOCK_ANOMALIES)
  return {...state, drill: {...drill, anomalies}}
}

// Minutes for Redo while this kata is in the open drill. A different language
// or kata is not this round. Negative elapsed is a clock anomaly, not a duration.
export function openDrillMinutes(
  drill: DrillRecord,
  kataId: string,
  lang: Language,
  now: Date,
): number | undefined {
  const session = drill.session
  if (!session?.timed || session.lang !== lang || !session.kata_ids.includes(kataId)) return undefined
  const minutes = elapsedMinutes(session.started_at, now)
  if (!Number.isFinite(minutes) || minutes < 0) return undefined
  return roundMinutes(minutes)
}

export function clockLine(elapsed: number, timed: boolean, budget: number | null): string | null {
  if (!timed || budget === null || !Number.isFinite(elapsed)) return null
  const relation = elapsed <= budget ? 'inside' : 'over'
  return `Time: ${elapsed.toFixed(1)} min. Budget: ${budget} min. You are ${relation} the budget.`
}

export function clockState(session: DrillSession, minutes: number): 'untimed' | 'inside' | 'over' {
  if (!session.timed || session.budget_minutes === null) return 'untimed'
  return minutes <= session.budget_minutes ? 'inside' : 'over'
}

export function roundSummary(round: DrillRound): string {
  const outcomes = round.results.map(item => `${item.kata_id} ${item.outcome}`).join(', ')
  const line = clockLine(round.elapsed_minutes, round.timed, round.budget_minutes)
  if (!line) return `${outcomes}. Untimed round. Elapsed ${round.elapsed_minutes.toFixed(1)} min.`
  return `${outcomes}. ${line}`
}

// Runner phases other than a finished pass or fail are interruptions.
// The runner watchdog is not the drill budget.
export function outcomeFromUpdate(phase: string): SheetOutcome | null {
  if (phase === 'Passed') return 'passed'
  if (phase === 'Failed') return 'failed'
  if (phase.startsWith('Starting') || phase === 'Running') return null
  return 'incomplete'
}
