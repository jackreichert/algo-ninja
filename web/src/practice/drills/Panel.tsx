import {useEffect, useRef, useState} from 'react'
import {run, type Language} from '../../session'
import {utcStamp} from '../progress'
import type {PracticeStore} from '../storage'
import {collectGrades, type GradeRun} from './grade'
import {drillOf, roundSummary} from './session'
import {clockCaption, visibleClock} from './useDrillClock'

type Suite = {stub: string, tests: string, ids: string[]}

export type DrillKata = {
  id: string
  title: string
  minutes: number
  py: Suite
  js: Suite
}

const languageName: Record<Language, string> = {py: 'Python', js: 'JavaScript'}

export function Drills({catalog, store, onChange}: {
  catalog: readonly DrillKata[]
  store: PracticeStore
  onChange: () => void
}) {
  const [lang, setLang] = useState<Language>('py')
  const [timed, setTimed] = useState(true)
  const [pair, setPair] = useState(false)
  const [first, setFirst] = useState(catalog[0]?.id ?? '')
  const [second, setSecond] = useState(catalog[1]?.id ?? catalog[0]?.id ?? '')
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const hold = useRef<{stop: (() => void) | null}>({stop: null})
  const grading = useRef(false)
  const alive = useRef(true)
  const drill = drillOf(store.state)
  const session = drill.session
  const clock = visibleClock(store, new Date())
  const samePair = pair && first === second

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      hold.current.stop?.()
    }
  }, [])

  function onStart() {
    if (busy || grading.current || samePair || !first) return
    const ids = pair ? [first, second] : [first]
    const katas: {id: string, minutes: number}[] = []
    for (const id of ids) {
      const kata = catalog.find(item => item.id === id)
      if (!kata) return
      katas.push({id: kata.id, minutes: kata.minutes})
    }
    store.startDrill(katas, lang, timed, utcStamp(new Date()))
    onChange()
  }

  async function onGrade() {
    if (grading.current) return
    const open = drillOf(store.state).session
    if (!open) return
    grading.current = true
    const startedAt = open.started_at
    setBusy(true)
    const sheets = open.kata_ids.map(kataId => {
      const kata = catalog.find(item => item.id === kataId)
      const suite = kata ? kata[open.lang] : {tests: '', ids: [], stub: ''}
      const source = kata ? (store.draft(kataId, open.lang) ?? suite.stub) : ''
      return {kata_id: kataId, lang: open.lang, source, suite}
    })
    const runSheet: GradeRun = (suite, language, source, onPhase) => {
      if (suite.ids.length === 0) {
        onPhase('Stopped')
        return () => {}
      }
      return run(suite, language, source, update => onPhase(update.phase), () => {})
    }
    try {
      const results = await collectGrades(sheets, runSheet, hold.current, kataId => {
        if (alive.current) setNote(`Grading ${kataId}.`)
      })
      const current = drillOf(store.state).session
      if (current?.started_at === startedAt) store.gradeDrill(results, new Date())
    } finally {
      grading.current = false
      if (alive.current) {
        setBusy(false)
        setNote('')
      }
      onChange()
    }
  }

  return <main className="drill-session">
    <h1>Drills</h1>
    {session ? <section aria-label="Open drill">
      <h2>Open drill</h2>
      <p>{languageName[session.lang]} · {session.timed ? `${session.budget_minutes} min budget` : 'untimed'}</p>
      <ul>
        {session.kata_ids.map(id => {
          const kata = catalog.find(item => item.id === id)
          return <li key={id}>{id} {kata?.title ?? ''}</li>
        })}
      </ul>
      <p data-clock={clock.state}>{clockCaption(clock)}</p>
      {busy
        ? <button type="button" className="stop-grade" onClick={() => hold.current.stop?.()}>Stop grade</button>
        : <button type="button" className="grade-drill" onClick={onGrade}>Grade drill</button>}
      {note ? <p>{note}</p> : null}
    </section> : null}
    {drill.rounds.length > 0 ? <section aria-label="Drill rounds">
      <h2>Rounds</h2>
      <p>Drill grades do not change practice solves.</p>
      <ol>
        {drill.rounds.map((round, index) => <li key={`${round.started_at}-${index}`}>Drill grade: {roundSummary(round)}</li>)}
      </ol>
    </section> : null}
    <section aria-label="Start a drill">
      <h2>{session ? 'Start another' : 'Start'}</h2>
      {session ? <p>Starting a drill replaces the open one.</p> : null}
      <div role="group" aria-label="Drill language">
        {(['py', 'js'] as const).map(item => (
          <button type="button" key={item} aria-pressed={lang === item} onClick={() => setLang(item)} disabled={busy}>
            {languageName[item]}
          </button>
        ))}
      </div>
      <label><input type="checkbox" checked={timed} disabled={busy} onChange={event => setTimed(event.target.checked)} /> Timed</label>
      <label><input type="checkbox" checked={pair} disabled={busy} onChange={event => setPair(event.target.checked)} /> Pair</label>
      <label>Kata <select value={first} disabled={busy} onChange={event => setFirst(event.target.value)}>
        {catalog.map(item => <option key={item.id} value={item.id}>{item.id} {item.title}</option>)}
      </select></label>
      {pair ? <label>Second kata <select value={second} disabled={busy} onChange={event => setSecond(event.target.value)}>
        {catalog.map(item => <option key={item.id} value={item.id}>{item.id} {item.title}</option>)}
      </select></label> : null}
      <button type="button" className="primary" onClick={onStart} disabled={busy || samePair || !first}>Start drill</button>
    </section>
  </main>
}
