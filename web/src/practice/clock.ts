// Elapsed practice time is always `now - started_at`. A delayed interval must not
// add up its own ticks: a background tab can pause those callbacks.

export type Clock = {
  now(): Date
}

export function systemClock(): Clock {
  return {now: () => new Date()}
}

export function manualClock(start: Date): Clock & {advance(ms: number): void, set(next: Date): void} {
  let current = start.getTime()
  return {
    now: () => new Date(current),
    advance(ms: number) {
      current += ms
    },
    set(next: Date) {
      current = next.getTime()
    },
  }
}

export function elapsedMinutes(startedAt: string, now: Date): number {
  return (now.getTime() - Date.parse(startedAt)) / 60_000
}

export function roundMinutes(minutes: number): number {
  return Math.round(minutes * 100) / 100
}

export function formatMinutes(minutes: number): string {
  if (!Number.isFinite(minutes)) return '0.0 min'
  return `${minutes.toFixed(1)} min`
}

export type ElapsedReading = {
  minutes: number
  anomaly: 'backward' | null
}

// `previous` is the last sample, not a running total. A gap with no sample is
// not an anomaly: the next reading still includes that time.
export function readElapsed(startedAt: string, now: Date, previous: number | null): ElapsedReading {
  const minutes = elapsedMinutes(startedAt, now)
  const anomaly = previous !== null && Number.isFinite(minutes) && minutes < previous ? 'backward' : null
  return {minutes, anomaly}
}
