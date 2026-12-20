import {expect, test} from 'vitest'
import {parseExercise} from '../../studio-core/model/exercise.mjs'
import {blankDraft, serializeDraft} from '../../studio-core/model/draft.mjs'
import exerciseFile from '../../../system-designs/16-notifications/exercise.json'
import {offersDesign} from '../../src/reader/pilot'
import {
  addGroup,
  addNode,
  addNote,
  connect,
  deleteNodes,
  endGesture,
  gridPosition,
  normalizeDesign,
  openHistory,
  previewPositions,
  redo,
  sameDocument,
  setViewport,
  undo,
  updateNode,
  type DraftExercise,
  type History,
} from '../../src/studio/canvas/commands'

const parsed = parseExercise(exerciseFile)
if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
const exercise: DraftExercise = {
  id: parsed.exercise.id,
  allowedTypes: parsed.exercise.allowedTypes,
}

function must(result: {ok: true, history: History} | {ok: false, history: History, errors: {message: string}[]}): History {
  expect(result.ok, result.ok ? '' : result.errors.map(error => error.message).join(' ')).toBe(true)
  if (!result.ok) throw new Error('unreachable')
  return result.history
}

function draw(place: (index: number) => [number, number]): History {
  let history = openHistory(blankDraft(), exercise)
  const steps = [
    ['api', 'API'],
    ['queue', 'Queue'],
    ['worker', 'Worker'],
    ['external-provider', 'External provider'],
  ] as const
  for (let index = 0; index < steps.length; index += 1) {
    history = must(addNode(history, steps[index][0], place(index), steps[index][1], exercise))
  }
  const [api, queue, worker, provider] = history.present.nodes
  history = must(connect(history, api.id, 'enqueue', queue.id, 'urgent', exercise))
  history = must(connect(history, queue.id, 'dequeue', worker.id, undefined, exercise))
  history = must(connect(history, worker.id, 'send', provider.id, undefined, exercise))
  history = must(updateNode(history, queue.id, {config: {lane: 'urgent'}}, exercise))
  history = must(updateNode(history, worker.id, {config: {attemptLimit: 3}}, exercise))
  return history
}

test('build design is offered when the course bundle says so', () => {
  expect(offersDesign('16-notifications')).toBe(true)
  expect(offersDesign('15-rate-limiter')).toBe(true)
  expect(offersDesign('01-algoexpert')).toBe(false)
  expect(offersDesign('17-authorization')).toBe(false)
  expect(offersDesign('notifications')).toBe(false)
  expect(offersDesign('rate-limiter')).toBe(false)
  expect(exercise.id).toBe('notifications')
})

test('three placements normalize to the same topology and settings', () => {
  const dropped = draw(index => [30 + index * 40, 12])
  const tapped = draw(gridPosition)
  const typed = draw(index => [8, 40 + index * 16])
  expect(normalizeDesign(dropped.present)).toEqual(normalizeDesign(tapped.present))
  expect(normalizeDesign(typed.present)).toEqual(normalizeDesign(tapped.present))
  expect(normalizeDesign(tapped.present).edges.map(edge => edge.operation).sort()).toEqual(['dequeue', 'enqueue', 'send'])
  const queue = normalizeDesign(tapped.present).nodes.find(node => node.type === 'queue')
  const worker = normalizeDesign(tapped.present).nodes.find(node => node.type === 'worker')
  expect(queue?.config).toEqual({lane: 'urgent'})
  expect(worker?.config).toEqual({attemptLimit: 3})
})

test('one drag is one undo and delete restores the node with both edges', () => {
  let history = draw(gridPosition)
  const queue = history.present.nodes.find(node => node.type === 'queue')
  if (!queue) throw new Error('missing queue')
  const start = history.present.view.positions[queue.id]
  let preview = must(previewPositions(history, [{id: queue.id, position: [start[0] + 10, start[1] + 4]}], exercise))
  preview = must(previewPositions(preview, [{id: queue.id, position: [start[0] + 80, start[1] + 30]}], exercise))
  preview = must(previewPositions(preview, [{id: queue.id, position: [start[0] + 120, start[1] + 48]}], exercise))
  const dragged = endGesture(preview, exercise)
  expect(dragged.past).toHaveLength(history.past.length + 1)
  expect(dragged.present.view.positions[queue.id]).toEqual([start[0] + 120, start[1] + 48])

  const grouped = must(addGroup(dragged, 'Buffers', [queue.id], exercise))
  const noted = must(addNote(grouped, 'Retries stop here', [12, 240], exercise))
  const removed = must(deleteNodes(noted, [queue.id], exercise))
  expect(removed.past).toHaveLength(noted.past.length + 1)
  expect(removed.present.nodes.some(node => node.id === queue.id)).toBe(false)
  expect(removed.present.edges.some(edge => edge.from === queue.id || edge.to === queue.id)).toBe(false)

  const restored = undo(removed)
  expect(sameDocument(restored.present, noted.present)).toBe(true)
  expect(restored.present.nodes.find(node => node.id === queue.id)?.config).toEqual({lane: 'urgent'})
  expect(restored.present.edges.filter(edge => edge.from === queue.id || edge.to === queue.id)).toHaveLength(2)
  expect(restored.present.view.groups[0]?.nodeIds).toContain(queue.id)
  expect(restored.present.view.positions[queue.id]).toEqual([start[0] + 120, start[1] + 48])

  const redone = redo(restored, exercise)
  expect(redone.present.nodes.some(node => node.id === queue.id)).toBe(false)
  const beforeDrag = undo(dragged)
  expect(beforeDrag.present.view.positions[queue.id]).toEqual(start)
  const again = redo(beforeDrag, exercise)
  expect(again.present.view.positions[queue.id]).toEqual([start[0] + 120, start[1] + 48])
})

test('a rejected edit leaves the document intact', () => {
  const history = draw(gridPosition)
  const api = history.present.nodes.find(node => node.type === 'api')
  if (!api) throw new Error('missing api')
  const before = serializeDraft(history.present)
  const rejected = connect(history, api.id, 'enqueue', api.id, undefined, exercise)
  expect(rejected.ok).toBe(false)
  if (!rejected.ok) expect(rejected.errors[0]?.message).toMatch(/not allowed/)
  expect(serializeDraft(rejected.history.present)).toBe(before)
  expect(rejected.history.past).toEqual(history.past)

  const badZoom = setViewport(history, {x: 0, y: 0, zoom: 0}, exercise)
  expect(badZoom.ok).toBe(false)
  expect(serializeDraft(badZoom.history.present)).toBe(before)

  const panned = must(setViewport(history, {x: 40, y: -8, zoom: 1.2}, exercise))
  expect(panned.past).toEqual(history.past)
  expect(panned.present.view.viewport).toEqual({x: 40, y: -8, zoom: 1.2})
  const worker = history.present.nodes.find(node => node.type === 'worker')
  if (!worker) throw new Error('missing worker')
  const badLimit = updateNode(history, worker.id, {config: {attemptLimit: 0}}, exercise)
  expect(badLimit.ok).toBe(false)
  expect(serializeDraft(badLimit.history.present)).toBe(before)
})
