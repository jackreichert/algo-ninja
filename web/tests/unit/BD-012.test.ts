import {expect, test} from 'vitest'
import {STORAGE_KEY} from '../../src/practice/backup'
import {elapsedMinutes, manualClock, readElapsed} from '../../src/practice/clock'
import {collectGrades} from '../../src/practice/drills/grade'
import {
  clockLine,
  drillBudget,
  openDrillMinutes,
  outcomeFromUpdate,
} from '../../src/practice/drills/session'
import {sheetStatus, utcStamp, type RunResult} from '../../src/practice/progress'
import {PracticeStore, type StoragePort} from '../../src/practice/storage'

const ids = new Set(['01', '02', '03'])
const pyAt = '2026-12-19T01:02:03+00:00'
const jsAt = '2026-12-18T04:05:06+00:00'
const started = new Date('2026-12-19T14:00:00Z')
const stub = 'def blank():\n    pass\n'
const suite = {tests: '', ids: ['one']}

function memory(seed?: string): StoragePort & {values: Map<string, string>} {
  const values = new Map<string, string>()
  if (seed !== undefined) values.set(STORAGE_KEY, seed)
  return {
    values,
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value) },
  }
}

function single(passed: boolean, at: string | null): RunResult {
  return {kind: 'single', current: true, complete: true, passed, at}
}

function marks(store: PracticeStore) {
  return JSON.parse(JSON.stringify(store.state.katas))
}

test('timed, untimed, and pair budgets match the drill clock', () => {
  expect(drillBudget([15], true)).toBe(15)
  expect(drillBudget([15, 40], true)).toBe(45)
  expect(drillBudget([10, 20], true)).toBe(30)
  expect(drillBudget([15], false)).toBeNull()
  expect(clockLine(10, true, 15)).toBe('Time: 10.0 min. Budget: 15 min. You are inside the budget.')
  expect(clockLine(15, true, 15)).toBe('Time: 15.0 min. Budget: 15 min. You are inside the budget.')
  expect(clockLine(20, true, 15)).toBe('Time: 20.0 min. Budget: 15 min. You are over the budget.')
  expect(clockLine(50, false, null)).toBeNull()

  const clock = manualClock(started)
  const at = utcStamp(clock.now())
  const store = PracticeStore.open(memory(), ids)
  store.startDrill([{id: '01', minutes: 15}], 'py', true, at)
  expect(store.drill().session).toEqual({
    kata_ids: ['01'],
    started_at: at,
    budget_minutes: 15,
    timed: true,
    lang: 'py',
  })
  store.startDrill([{id: '01', minutes: 15}, {id: '02', minutes: 40}], 'js', true, at)
  expect(store.drill().session?.budget_minutes).toBe(45)
  expect(store.drill().session?.lang).toBe('js')
  store.startDrill([{id: '03', minutes: 25}], 'py', false, at)
  expect(store.drill().session).toEqual({
    kata_ids: ['03'],
    started_at: at,
    budget_minutes: null,
    timed: false,
    lang: 'py',
  })
  expect(Object.keys(JSON.parse(store.exportText()).drill.session)).toEqual([
    'kata_ids', 'started_at', 'budget_minutes', 'timed', 'lang',
  ])
})

test('resume and a background gap use the UTC start instead of tick count', () => {
  const clock = manualClock(started)
  const at = utcStamp(clock.now())
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.startDrill([{id: '01', minutes: 15}, {id: '02', minutes: 25}], 'js', true, at)
  expect(store.drill().session?.budget_minutes).toBe(40)

  clock.advance(60_000)
  const early = readElapsed(at, clock.now(), null)
  expect(early.minutes).toBeCloseTo(1)
  expect(early.anomaly).toBeNull()
  // No samples during the gap. The next reading still includes it.
  clock.advance(30 * 60_000)
  const resumed = readElapsed(at, clock.now(), early.minutes)
  expect(resumed.anomaly).toBeNull()
  expect(resumed.minutes).toBeCloseTo(31)

  clock.advance(19 * 60_000)
  const raw = saved.values.get(STORAGE_KEY)!
  const restored = PracticeStore.open(memory(raw), ids)
  const elapsed = elapsedMinutes(restored.drill().session!.started_at, clock.now())
  expect(restored.drill().session?.lang).toBe('js')
  expect(elapsed).toBeCloseTo(50)
  expect(clockLine(elapsed, true, restored.drill().session!.budget_minutes)).toContain('over')
  expect(raw).not.toContain('tick')
})

test('a backward clock is recorded and does not invent the missing time', () => {
  const clock = manualClock(started)
  const at = utcStamp(clock.now())
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.startDrill([{id: '01', minutes: 15}], 'py', true, at)
  clock.advance(10 * 60_000)
  const later = readElapsed(at, clock.now(), null)
  clock.set(new Date(started.getTime() + 4 * 60_000))
  const backward = readElapsed(at, clock.now(), later.minutes)
  expect(backward.anomaly).toBe('backward')
  expect(backward.minutes).toBeCloseTo(4)
  expect(backward.minutes).toBeLessThan(later.minutes)

  store.recordAnomaly(utcStamp(clock.now()), backward.minutes)
  const restored = PracticeStore.open(saved, ids)
  expect(restored.drill().anomalies).toEqual([{
    at: utcStamp(clock.now()),
    kind: 'backward',
    elapsed_minutes: 4,
  }])
  expect(elapsedMinutes(restored.drill().session!.started_at, clock.now())).toBeCloseTo(4)
})

test('a mixed grade, a timeout, and a suite leave solve records identical', async () => {
  const clock = manualClock(started)
  const at = utcStamp(clock.now())
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', 'solved sheet\n')
  store.recordRun('01', 'py', single(true, pyAt))
  store.recordRun('01', 'js', single(true, jsAt))
  store.recordRun('02', 'py', single(false, null))
  const katas = store.state.katas
  const before = marks(store)
  const solvedBefore = sheetStatus(store.mark('01', 'py'))

  store.startDrill([{id: '01', minutes: 15}, {id: '02', minutes: 25}], 'py', true, at)
  expect(store.state.katas).toBe(katas)
  clock.advance(50 * 60_000)
  store.gradeDrill([
    {kata_id: '01', outcome: 'passed'},
    {kata_id: '02', outcome: 'failed'},
  ], clock.now())
  expect(store.state.katas).toBe(katas)
  expect(marks(store)).toEqual(before)
  expect(store.mark('01', 'py')).toEqual({passed: true, solves: 0, solvedAt: pyAt})
  expect(store.mark('01', 'js')).toEqual({passed: true, solves: 0, solvedAt: jsAt})
  expect(store.mark('02', 'py')).toEqual({passed: false, solves: 0})
  const mixed = store.drill().rounds[0]
  expect(mixed.results).toEqual([
    {kata_id: '01', outcome: 'passed'},
    {kata_id: '02', outcome: 'failed'},
  ])
  expect(mixed.elapsed_minutes).toBe(50)
  expect(mixed.budget_minutes).toBe(40)
  expect(clockLine(mixed.elapsed_minutes, mixed.timed, mixed.budget_minutes)).toContain('over')
  expect(store.drill().session?.started_at).toBe(at)

  store.recordRun('01', 'py', {kind: 'suite', current: true, complete: true, passed: false, at: pyAt})
  expect(store.state.katas).toBe(katas)

  const phases = ['Passed', 'Timed out', 'Failed']
  let ran = 0
  const sheets = ['01', '02', '03'].map(kata_id => ({kata_id, lang: 'py' as const, source: 'x', suite}))
  const collected = await collectGrades(sheets, (_suite, _lang, _source, onPhase) => {
    const phase = phases[ran] ?? 'Failed'
    ran += 1
    onPhase('Running')
    onPhase(phase)
    return () => onPhase('Stopped')
  })
  expect(collected.map(item => item.outcome)).toEqual(['passed', 'incomplete', 'incomplete'])
  expect(ran).toBe(2)
  expect(outcomeFromUpdate('Timed out')).toBe('incomplete')
  expect(outcomeFromUpdate('Stopped')).toBe('incomplete')
  expect(outcomeFromUpdate('Failed')).toBe('failed')
  expect(outcomeFromUpdate('Running')).toBeNull()

  store.gradeDrill(collected.filter(item => item.kata_id === '01' || item.kata_id === '02'), clock.now())
  expect(store.drill().rounds[1].results).toEqual([
    {kata_id: '01', outcome: 'passed'},
    {kata_id: '02', outcome: 'incomplete'},
  ])
  expect(store.state.katas).toBe(katas)
  expect(marks(store)).toEqual(before)
  expect(sheetStatus(store.mark('01', 'py'))).toBe(solvedBefore)
  const stored = JSON.parse(saved.values.get(STORAGE_KEY)!).katas
  expect(stored['01'].progress).toEqual(before['01'].progress)
  expect(stored['01'].drafts).toEqual(before['01'].drafts)
  expect(stored['02'].progress).toEqual(before['02'].progress)
})

test('a one-kata pass, fail, and interruption do not change solved marks', () => {
  const clock = manualClock(started)
  const at = utcStamp(clock.now())
  const store = PracticeStore.open(memory(), ids)
  store.recordRun('01', 'py', single(true, pyAt))
  const before = marks(store)
  const katas = store.state.katas
  store.startDrill([{id: '01', minutes: 15}], 'py', true, at)
  for (const outcome of ['passed', 'failed', 'incomplete'] as const) {
    clock.advance(60_000)
    store.gradeDrill([{kata_id: '01', outcome}], clock.now())
    expect(store.state.katas).toBe(katas)
    expect(marks(store)).toEqual(before)
    expect(store.drill().rounds.at(-1)?.results).toEqual([{kata_id: '01', outcome}])
  }
  expect(store.mark('01', 'py')).toEqual({passed: true, solves: 0, solvedAt: pyAt})
  expect(store.drill().rounds.map(round => round.results[0].outcome)).toEqual(['passed', 'failed', 'incomplete'])
})

test('redo during a drill stores elapsed minutes and a backup keeps the session', () => {
  const clock = manualClock(started)
  const at = utcStamp(clock.now())
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.recordRun('01', 'py', single(true, pyAt))
  store.setDraft('01', 'py', 'attempt\n')
  store.setDraft('02', 'js', 'other\n')
  store.startDrill([{id: '01', minutes: 15}], 'py', true, at)
  clock.advance(18 * 60_000)
  const minutes = openDrillMinutes(store.drill(), '01', 'py', clock.now())
  expect(minutes).toBe(18)
  expect(openDrillMinutes(store.drill(), '01', 'js', clock.now())).toBeUndefined()
  expect(openDrillMinutes(store.drill(), '02', 'py', clock.now())).toBeUndefined()
  const redone = store.redo({kataId: '01', lang: 'py', text: 'attempt\n', stub, at: pyAt, minutes})
  expect(redone.archived).toBe(true)
  expect(store.archivesFor('01', 'py')[0].minutes).toBe(18)

  store.setDraft('01', 'py', 'untimed attempt\n')
  const untimedAt = utcStamp(clock.now())
  store.startDrill([{id: '01', minutes: 15}], 'py', false, untimedAt)
  clock.advance(4 * 60_000)
  const untimed = openDrillMinutes(store.drill(), '01', 'py', clock.now())
  expect(untimed).toBeUndefined()
  store.redo({kataId: '01', lang: 'py', text: 'untimed attempt\n', stub, at, minutes: untimed})
  expect(store.archivesFor('01', 'py')[1].minutes).toBeUndefined()

  clock.advance(30_000)
  store.gradeDrill([{kata_id: '01', outcome: 'failed'}], clock.now())
  const beforeMarks = marks(store)
  const copy = store.exportText()
  const restored = PracticeStore.open(memory(), ids)
  expect(restored.importText(copy, () => { throw new Error('empty store should not confirm') }).outcome).toBe('replaced')
  expect(restored.drill().session).toMatchObject({
    kata_ids: ['01'],
    started_at: untimedAt,
    budget_minutes: null,
    timed: false,
    lang: 'py',
  })
  expect(restored.drill().rounds.at(-1)?.elapsed_minutes).toBe(4.5)
  expect(elapsedMinutes(restored.drill().session!.started_at, clock.now())).toBeCloseTo(4.5)
  expect(restored.archivesFor('01', 'py').map(item => item.minutes)).toEqual([18, undefined])
  expect(marks(restored)).toEqual(beforeMarks)

  const old = JSON.stringify({
    version: 1,
    katas: {'01': {drafts: {py: 'kept\n'}, progress: {py: {passed: true, solves: 1, solvedAt: pyAt}}}},
  })
  const legacy = PracticeStore.open(memory(old), ids)
  expect(legacy.failure).toBeNull()
  expect(legacy.draft('01', 'py')).toBe('kept\n')
  expect(legacy.mark('01', 'py')).toEqual({passed: true, solves: 1, solvedAt: pyAt})
  expect(legacy.drill().session).toBeNull()
  expect(legacy.exportText()).not.toContain('drill')

  const kept = PracticeStore.open(memory(), ids)
  kept.setDraft('01', 'py', 'keep\n')
  const bad = {
    version: 1,
    katas: {},
    drill: {
      session: {kata_ids: ['01'], started_at: at, budget_minutes: null, timed: true, lang: 'py'},
      rounds: [],
    },
  }
  expect(kept.importText(JSON.stringify(bad), () => true).outcome).toBe('rejected')
  expect(kept.draft('01', 'py')).toBe('keep\n')
  expect(kept.importText(JSON.stringify({version: 1, katas: {}, drill: {ticks: 1}}), () => true).outcome).toBe('rejected')
})

test('stop during a grade is incomplete for the sheets that did not finish', async () => {
  const hold: {stop: (() => void) | null} = {stop: null}
  const pending = collectGrades(
    ['01', '02'].map(kata_id => ({kata_id, lang: 'js' as const, source: 'sheet', suite})),
    (_suite, _lang, _source, onPhase) => {
      onPhase('Running')
      return () => onPhase('Stopped')
    },
    hold,
  )
  expect(typeof hold.stop).toBe('function')
  hold.stop?.()
  const results = await pending
  expect(results).toEqual([
    {kata_id: '01', outcome: 'incomplete'},
    {kata_id: '02', outcome: 'incomplete'},
  ])
})
