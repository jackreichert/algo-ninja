import {useEffect, useState} from 'react'
import {elapsedMinutes, formatMinutes, readElapsed} from '../clock'
import {utcStamp} from '../progress'
import type {PracticeStore} from '../storage'
import {clockState, drillOf} from './session'
import type {DrillRound} from './types'

export type ClockState = 'idle' | 'running' | 'untimed' | 'over-budget' | 'graded'

export type DrillTimer = {
  label: string
  state: ClockState
}

function gradedMinutes(rounds: readonly DrillRound[], startedAt: string): number | undefined {
  for (let index = rounds.length - 1; index >= 0; index -= 1) {
    if (rounds[index].started_at === startedAt) return rounds[index].elapsed_minutes
  }
  return undefined
}

// Idle is no open drill. A round for this start freezes the clock as graded.
// Running and over-budget are the timed budget. Untimed has no budget.
export function visibleClock(store: PracticeStore, now: Date): DrillTimer {
  const drill = drillOf(store.state)
  const session = drill.session
  if (!session) return {label: '', state: 'idle'}
  const graded = gradedMinutes(drill.rounds, session.started_at)
  if (graded !== undefined) return {label: formatMinutes(graded), state: 'graded'}
  const minutes = elapsedMinutes(session.started_at, now)
  const label = formatMinutes(minutes)
  const state = clockState(session, minutes)
  if (state === 'over') return {label, state: 'over-budget'}
  if (state === 'untimed') return {label, state: 'untimed'}
  return {label, state: 'running'}
}

export function clockCaption(clock: DrillTimer): string {
  if (clock.state === 'graded') return `Graded ${clock.label}. This is not a practice solve.`
  if (clock.state === 'untimed') return `Untimed. Elapsed ${clock.label}.`
  if (clock.state === 'over-budget') return `Over budget. ${clock.label}.`
  if (clock.state === 'running') return `Running. ${clock.label}.`
  return ''
}

// The interval only asks for another render. The label is `now - started_at`,
// so a callback that fires late still shows the time spent in the background.
// A graded round does not keep sampling, so the header is not rewritten each second.
export function useDrillClock(store: PracticeStore): DrillTimer {
  const drill = drillOf(store.state)
  const session = drill.session
  const graded = session ? gradedMinutes(drill.rounds, session.started_at) : undefined
  const [, setTick] = useState(0)
  useEffect(() => {
    if (!session || graded !== undefined) return
    let previous: number | null = null
    const sample = () => {
      const now = new Date()
      const reading = readElapsed(session.started_at, now, previous)
      previous = reading.minutes
      if (reading.anomaly === 'backward') store.recordAnomaly(utcStamp(now), reading.minutes)
      setTick(value => value + 1)
    }
    sample()
    const id = window.setInterval(sample, 1000)
    const onShow = () => {
      if (document.visibilityState === 'hidden') return
      sample()
    }
    document.addEventListener('visibilitychange', onShow)
    window.addEventListener('pageshow', onShow)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onShow)
      window.removeEventListener('pageshow', onShow)
    }
  }, [store, session, graded])
  return visibleClock(store, new Date())
}
