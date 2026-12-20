import {useEffect, useState} from 'react'
import {
  clockLabel,
  openClock,
  pauseClock,
  PRACTICE_CLOCK_KEY,
  readStoredClock,
  resumeClock,
  startClock,
  type PracticeClock,
} from './clock'

function readClockRaw(): string | null {
  try {
    return sessionStorage.getItem(PRACTICE_CLOCK_KEY)
  } catch {
    return null
  }
}

function writeClockRaw(clock: PracticeClock) {
  try {
    sessionStorage.setItem(PRACTICE_CLOCK_KEY, JSON.stringify(clock))
  } catch {
    // A blocked session store leaves the in-memory clock. The draft is unchanged.
  }
}

export function usePracticeClock() {
  const [clock, setClock] = useState(() => readStoredClock(readClockRaw()))
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    writeClockRaw(clock)
  }, [clock])

  useEffect(() => {
    if (!clock.timed || clock.paused) return undefined
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [clock.timed, clock.paused, clock.startedAt])

  const view = clockLabel(clock, now)
  return {
    text: view.text,
    state: view.state,
    start() {
      const at = Date.now()
      setNow(at)
      setClock(startClock(at))
    },
    pause() {
      const at = Date.now()
      setNow(at)
      setClock(current => pauseClock(current, at))
    },
    resume() {
      const at = Date.now()
      setNow(at)
      setClock(current => resumeClock(current, at))
    },
    reset() {
      setClock(openClock())
    },
  }
}
