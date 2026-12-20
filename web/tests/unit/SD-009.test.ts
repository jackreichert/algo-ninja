import {expect, test} from 'vitest'
import {blankDraft, projectSemantics} from '../../studio-core/model/draft.mjs'
import {parseExercise} from '../../studio-core/model/exercise.mjs'
import exerciseFile from '../../../system-designs/16-notifications/exercise.json'
import {openHistory, recordAssumptions, recordDecision, type DraftExercise} from '../../src/studio/canvas/commands'
import {
  clockLabel,
  elapsedMs,
  openClock,
  pauseClock,
  readStoredClock,
  resumeClock,
  startClock,
} from '../../src/studio/session/clock'
import {markdownSection} from '../../src/studio/session/sections'
import {readDecision, scenarioReady, writeDecision} from '../../src/studio/decision/text'

const parsed = parseExercise(exerciseFile)
if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
const exercise: DraftExercise = {id: parsed.exercise.id, allowedTypes: parsed.exercise.allowedTypes}

function mustHistory(result: {ok: boolean, history: ReturnType<typeof openHistory>, errors?: {message: string}[]}) {
  if (!result.ok) throw new Error((result.errors ?? []).map(error => error.message).join(' '))
  return result.history
}

const sample = [
  '# Title',
  '',
  '## Clarifying answers',
  'Only the requested section.',
  '',
  '```',
  '## Clarifying answers',
  'inside a fence',
  '```',
  '',
  '## Later',
  'Hidden.',
  '',
  '## Decision review',
  'Review body.',
  '### Nested',
  'Still the review.',
  '## After',
  'Hidden too.',
].join('\n')

test('a requested section stops at the next heading and keeps a fenced heading', () => {
  const clarifying = markdownSection(sample, 'Clarifying answers')
  expect(clarifying).toContain('Only the requested section.')
  expect(clarifying).toContain('inside a fence')
  expect(clarifying).not.toContain('Hidden.')
  const review = markdownSection(sample, 'Decision review')
  expect(review).toContain('### Nested')
  expect(review).toContain('Still the review.')
  expect(review).not.toContain('Hidden too.')
  expect(markdownSection(sample, 'Missing')).toBeNull()
})

test('the optional clock pauses without becoming the untimed default', () => {
  expect(clockLabel(openClock(), 0).state).toBe('untimed')
  const started = startClock(1_000)
  const later = pauseClock(started, 4_000)
  expect(elapsedMs(later, 9_000)).toBe(3_000)
  const resumed = resumeClock(later, 9_000)
  expect(elapsedMs(resumed, 10_000)).toBe(4_000)
  const over = pauseClock(startClock(0), 26 * 60_000)
  expect(clockLabel(over, 26 * 60_000).text).toContain('Past 25 min.')
  expect(readStoredClock('not json').timed).toBe(false)
  expect(readStoredClock(JSON.stringify({timed: true, paused: false, accumulatedMs: 10})).paused).toBe(true)
})

test('a written decision round-trips and an older note stays unmatched', () => {
  const answers = {retry: 'Retry the unknown ones.', stop: 'The on-call owner.', evidence: 'A missing reset report.'}
  const stored = writeDecision(answers)
  expect(readDecision(stored).answers).toEqual(answers)
  expect(readDecision(stored).unmatched).toBe('')
  expect(readDecision('Decision text.').unmatched).toBe('Decision text.')
  expect(readDecision('Decision text.').answers.retry).toBe('')
  expect(writeDecision({retry: '   ', stop: '', evidence: ''})).toBe('')
  expect(scenarioReady([])).toBe(false)
  expect(scenarioReady(['   '])).toBe(false)
  expect(scenarioReady(['Keep a reserved lane.'])).toBe(true)
})

test('assumptions and the decision do not change the graph', () => {
  const history = openHistory(blankDraft(exercise.id), exercise)
  const noted = mustHistory(recordAssumptions(history, ['  Keep a reserved lane.  ', '   '], exercise))
  expect(noted.present.assumptions).toEqual(['Keep a reserved lane.'])
  expect(noted.present.nodes).toEqual([])
  expect(noted.present.revision).toBe(1)
  const decided = mustHistory(recordDecision(noted, 'A written call.', exercise))
  expect(decided.present.decision).toBe('A written call.')
  expect(projectSemantics(decided.present)).toEqual(projectSemantics(history.present))
  const unchanged = mustHistory(recordAssumptions(history, ['   '], exercise))
  expect(unchanged.present.revision).toBe(0)
})
