import {expect, test} from 'vitest'
import {blankDraft} from '../../studio-core/model/draft.mjs'
import {parseExercise} from '../../studio-core/model/exercise.mjs'
import exerciseFile from '../../../system-designs/16-notifications/exercise.json'
import {
  addNode,
  endGesture,
  openHistory,
  previewPositions,
  updateNode,
  type DraftExercise,
} from '../../src/studio/canvas/commands'
import {pilotRubric} from '../../src/studio/review/rubric'
import {
  applyDraft,
  beginCheck,
  completeCheck,
  focusStep,
  openReview,
  reportCurrent,
  runCapacity,
  runStructuralCheck,
  scenarioFromFields,
  type CheckOutcome,
} from '../../src/studio/review/session'

const parsed = parseExercise(exerciseFile)
if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
const exercise: DraftExercise = {id: parsed.exercise.id, allowedTypes: parsed.exercise.allowedTypes}

const ready: CheckOutcome = {
  ok: true,
  findings: [],
  counts: {Gap: 0, 'Needs detail': 0, Discuss: 0, Met: 0},
  summary: '0 gaps, 0 needs detail, 0 to discuss, 0 met.',
}

const later: CheckOutcome = {
  ok: true,
  findings: [],
  counts: {Gap: 9, 'Needs detail': 0, Discuss: 0, Met: 0},
  summary: '9 gaps, 0 needs detail, 0 to discuss, 0 met.',
}

function mustHistory(result: {ok: boolean, history: ReturnType<typeof openHistory>, errors?: {message: string}[]}) {
  if (!result.ok) throw new Error((result.errors ?? []).map(error => error.message).join(' '))
  return result.history
}

function queueDraft() {
  let history = openHistory(blankDraft(exercise.id), exercise)
  history = mustHistory(addNode(history, 'queue', [10, 20], 'Lane', exercise))
  history = mustHistory(updateNode(history, 'n1', {config: {lane: 'urgent', budgetPerSecond: 500}}, exercise))
  const budgeted = history.present
  const preview = previewPositions(history, [{id: 'n1', position: [80, 90]}], exercise)
  if (!preview.ok) throw new Error(preview.errors.map(error => error.message).join(' '))
  const moved = endGesture(preview.history, exercise).present
  history = openHistory(budgeted, exercise)
  const lowered = mustHistory(updateNode(history, 'n1', {config: {lane: 'urgent', budgetPerSecond: 100}}, exercise)).present
  const renamed = mustHistory(updateNode(openHistory(budgeted, exercise), 'n1', {label: 'Renamed lane'}, exercise)).present
  return {budgeted, moved, lowered, renamed}
}

test('a move keeps the check and a budget or rubric change marks it stale', () => {
  const drafts = queueDraft()
  const opened = openReview(drafts.budgeted, 1)
  const started = beginCheck(opened)
  const done = completeCheck(started.model, started.request, ready)
  expect(done.report?.phase).toBe('ready')
  if (done.report?.phase !== 'ready') return
  expect(Object.hasOwn(done.report, 'grade')).toBe(false)

  const parked = applyDraft(done, drafts.moved, 1)
  expect(parked.semanticRevision).toBe(done.semanticRevision)
  expect(reportCurrent(parked, drafts.moved, 1)).toBe(true)

  const renamed = applyDraft(done, drafts.renamed, 1)
  expect(reportCurrent(renamed, drafts.renamed, 1)).toBe(true)

  const budgeted = applyDraft(done, drafts.lowered, 1)
  expect(budgeted.semanticRevision).toBe(done.semanticRevision + 1)
  expect(reportCurrent(budgeted, drafts.lowered, 1)).toBe(false)

  const versioned = applyDraft(done, drafts.budgeted, 2)
  expect(versioned.semanticRevision).toBe(done.semanticRevision + 1)
  expect(reportCurrent(versioned, drafts.budgeted, 2)).toBe(false)
  expect(reportCurrent(done, drafts.budgeted, 1)).toBe(true)
})

test('a late result from an older revision is discarded', () => {
  const drafts = queueDraft()
  const opened = openReview(drafts.budgeted, 1)
  const first = beginCheck(opened)
  const finished = completeCheck(first.model, first.request, ready)
  const second = beginCheck(finished)
  const shifted = applyDraft(second.model, drafts.lowered, 1)
  const discarded = completeCheck(shifted, second.request, later)
  expect(discarded).toBe(shifted)
  expect(discarded.report).toBe(finished.report)

  const retry = beginCheck(discarded)
  const applied = completeCheck(retry.model, retry.request, later)
  const staleArrival = completeCheck(applied, second.request, ready)
  expect(staleArrival).toBe(applied)
  expect(staleArrival.report?.phase).toBe('ready')
  if (staleArrival.report?.phase !== 'ready') return
  expect(staleArrival.report.summary).toBe(later.summary)
  expect(Object.hasOwn(staleArrival.report, 'grade')).toBe(false)
})

test('a thrown check leaves the draft unchanged and has no grade', async () => {
  const draft = queueDraft().budgeted
  const before = structuredClone(draft)
  const failed = await runStructuralCheck(draft, pilotRubric, () => {
    throw new Error('simulated failure')
  })
  expect(failed).toEqual({ok: false})
  expect(Object.hasOwn(failed, 'grade')).toBe(false)
  expect(Object.hasOwn(failed, 'counts')).toBe(false)
  expect(Object.hasOwn(failed, 'findings')).toBe(false)
  expect(draft).toEqual(before)

  const blank = blankDraft()
  const checked = await runStructuralCheck(blank, pilotRubric)
  expect(checked.ok).toBe(true)
  if (!checked.ok) return
  expect(Object.keys(checked).sort()).toEqual(['counts', 'findings', 'ok', 'summary'])
  expect(checked.summary).not.toMatch(/\d+\s*\/\s*\d+/)
  expect(checked.summary).not.toContain('%')
  expect(checked.summary).not.toContain('score')
})

test('a missing path target focuses the last node that is still present', () => {
  expect(focusStep(['intake', 'worker', 'provider'], new Set(['intake', 'worker']))).toBe('worker')
  expect(focusStep(['intake', 'worker', 'provider'], new Set(['intake', 'worker', 'provider']))).toBe('provider')
  expect(focusStep([], new Set(['intake']))).toBeNull()
})

test('scenario inputs stay pending until supplied, then the 1800 second case reports the shortfall', () => {
  const empty = scenarioFromFields({
    recipients: '',
    windowSeconds: '',
    providerRequestsPerSecond: '',
    reservedRequestsPerSecond: '',
    requestsPerRecipient: '',
    alternativeWindowSeconds: '',
  })
  expect(empty.ok).toBe(false)
  if (empty.ok) return
  expect(empty.pending).toBe(true)

  const parsed = scenarioFromFields({
    recipients: '3000000',
    windowSeconds: '1800',
    providerRequestsPerSecond: '2000',
    reservedRequestsPerSecond: '500',
    requestsPerRecipient: '1',
    alternativeWindowSeconds: '2000',
  })
  expect(parsed.ok).toBe(true)
  if (!parsed.ok) return
  const compared = runCapacity(parsed.input)
  expect(compared.baseline.shortfall).toBe(300000)
  expect(compared.baseline.attempts).toBe(2700000)
  expect(compared.alternative.shortfall).toBe(0)
  expect(compared.alternative.attempts).toBe(3000000)
  expect(Object.hasOwn(compared.baseline, 'grade')).toBe(false)
})
