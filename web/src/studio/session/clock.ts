// Studio timing stays separate from coding drills and practice progress.
export const PRACTICE_CLOCK_KEY = 'algo-dojo-studio-clock'

export const OPTIONAL_BUDGET_MINUTES = 25

export type PracticeClock = {
  timed: boolean
  paused: boolean
  startedAt: number | null
  accumulatedMs: number
}

export function openClock(): PracticeClock {
  return {timed: false, paused: false, startedAt: null, accumulatedMs: 0}
}

export function startClock(now: number): PracticeClock {
  return {timed: true, paused: false, startedAt: now, accumulatedMs: 0}
}

function runningMs(clock: PracticeClock, now: number): number {
  if (clock.startedAt === null) return 0
  return Math.max(0, now - clock.startedAt)
}

export function elapsedMs(clock: PracticeClock, now: number): number {
  if (!clock.timed) return 0
  return clock.accumulatedMs + (clock.paused ? 0 : runningMs(clock, now))
}

export function pauseClock(clock: PracticeClock, now: number): PracticeClock {
  if (!clock.timed || clock.paused) return clock
  return {
    timed: true,
    paused: true,
    startedAt: null,
    accumulatedMs: clock.accumulatedMs + runningMs(clock, now),
  }
}

export function resumeClock(clock: PracticeClock, now: number): PracticeClock {
  if (!clock.timed || !clock.paused) return clock
  return {...clock, paused: false, startedAt: now}
}

export function clockLabel(clock: PracticeClock, now: number): {text: string, state: 'untimed' | 'running' | 'paused'} {
  if (!clock.timed) return {text: 'Untimed', state: 'untimed'}
  const totalSeconds = Math.floor(elapsedMs(clock, now) / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const shown = `${minutes}:${String(seconds).padStart(2, '0')}`
  const over = elapsedMs(clock, now) >= OPTIONAL_BUDGET_MINUTES * 60_000
  const budget = over ? `Past ${OPTIONAL_BUDGET_MINUTES} min.` : `Optional ${OPTIONAL_BUDGET_MINUTES} min.`
  const state = clock.paused ? 'paused' : 'running'
  const prefix = clock.paused ? 'Paused' : 'Running'
  return {text: `${prefix}. ${shown}. ${budget}`, state}
}

export function readStoredClock(raw: string | null): PracticeClock {
  if (!raw) return openClock()
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return openClock()
  }
  if (!value || typeof value !== 'object') return openClock()
  const record = value as Record<string, unknown>
  if (record.timed !== true) return openClock()
  if (typeof record.accumulatedMs !== 'number' || !Number.isFinite(record.accumulatedMs) || record.accumulatedMs < 0) {
    return openClock()
  }
  const paused = record.paused === true
  const startedAt = typeof record.startedAt === 'number' && Number.isFinite(record.startedAt) ? record.startedAt : null
  if (!paused && startedAt === null) {
    return {timed: true, paused: true, startedAt: null, accumulatedMs: record.accumulatedMs}
  }
  return {timed: true, paused, startedAt: paused ? null : startedAt, accumulatedMs: record.accumulatedMs}
}
