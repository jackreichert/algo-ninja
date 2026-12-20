import {blankDraft, parseDraft, serializeDraft, type DraftExercise, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {componentType} from '../../../studio-core/model/registry.mjs'

export type {DraftExercise, StudioDraft}

export type Point = [number, number]

export type History = {
  past: StudioDraft[]
  present: StudioDraft
  future: StudioDraft[]
  before: StudioDraft | null
}

export type EditResult =
  | {ok: true, history: History}
  | {ok: false, history: History, errors: {message: string}[]}

const HISTORY_LIMIT = 100

type RegistryType = {
  produces: string[]
  accepts: string[]
}

function issues(errors: {message: string}[]): {message: string}[] {
  return errors.map(error => ({message: error.message}))
}

function accept(draft: StudioDraft, exercise?: DraftExercise) {
  return parseDraft(draft, exercise ? {exercise} : undefined)
}

function fingerprint(document: StudioDraft): string {
  return JSON.stringify({...document, revision: 0})
}

function fail(history: History, errors: {message: string}[]): EditResult {
  return {ok: false, history, errors}
}

function usedIds(document: StudioDraft): Set<string> {
  const ids = new Set<string>()
  for (const node of document.nodes) ids.add(node.id)
  for (const edge of document.edges) ids.add(edge.id)
  for (const group of document.view.groups) ids.add(group.id)
  for (const note of document.view.notes) ids.add(note.id)
  return ids
}

function freshId(document: StudioDraft, prefix: string): string {
  const used = usedIds(document)
  let number = 1
  let id = prefix + number
  while (used.has(id)) {
    number += 1
    id = prefix + number
  }
  return id
}

export function gridPosition(index: number): Point {
  const column = index % 4
  const row = Math.floor(index / 4)
  return [24 + column * 170, 28 + row * 110]
}

export function openHistory(document: StudioDraft = blankDraft(), exercise?: DraftExercise): History {
  const parsed = accept(document, exercise)
  if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
  return {past: [], present: parsed.document, future: [], before: null}
}

export function canUndo(history: History): boolean {
  return history.before !== null || history.past.length > 0
}

export function canRedo(history: History): boolean {
  return history.before === null && history.future.length > 0
}

function remember(history: History, present: StudioDraft): History {
  const past = [...history.past, history.present]
  if (past.length > HISTORY_LIMIT) past.shift()
  return {past, present, future: [], before: null}
}

function commitChange(
  history: History,
  exercise: DraftExercise | undefined,
  change: (draft: StudioDraft) => void,
): EditResult {
  const draft = structuredClone(history.present)
  change(draft)
  const parsed = accept(draft, exercise)
  if (!parsed.ok) return fail(history, issues(parsed.errors))
  if (fingerprint(history.present) === fingerprint(parsed.document)) return {ok: true, history}
  const revised = accept({...parsed.document, revision: history.present.revision + 1}, exercise)
  if (!revised.ok) return fail(history, issues(revised.errors))
  return {ok: true, history: remember(history, revised.document)}
}

export function endGesture(history: History, exercise?: DraftExercise): History {
  if (!history.before) return history
  if (fingerprint(history.before) === fingerprint(history.present)) {
    return {...history, present: history.before, before: null}
  }
  const revised = accept({...history.present, revision: history.before.revision + 1}, exercise)
  if (!revised.ok) return {...history, present: history.before, before: null}
  const past = [...history.past, history.before]
  if (past.length > HISTORY_LIMIT) past.shift()
  return {past, present: revised.document, future: [], before: null}
}

export function undo(history: History): History {
  if (history.before) return {...history, present: history.before, before: null}
  if (history.past.length === 0) return history
  const present = history.past[history.past.length - 1]
  return {
    past: history.past.slice(0, -1),
    present,
    future: [history.present, ...history.future],
    before: null,
  }
}

export function redo(history: History, exercise?: DraftExercise): History {
  const settled = endGesture(history, exercise)
  if (settled.future.length === 0) return settled
  const [present, ...future] = settled.future
  const past = [...settled.past, settled.present]
  if (past.length > HISTORY_LIMIT) past.shift()
  return {past, present, future, before: null}
}

function settle(history: History, exercise?: DraftExercise): History {
  return endGesture(history, exercise)
}

export function addNode(
  history: History,
  type: string,
  position: Point,
  label: string,
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  return commitChange(settled, exercise, draft => {
    const id = freshId(draft, 'n')
    draft.nodes.push({id, type, label, config: {}})
    draft.view.positions[id] = position
  })
}

export function updateNode(
  history: History,
  id: string,
  patch: {label?: string, config?: Record<string, string | number>},
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  if (!settled.present.nodes.some(node => node.id === id)) {
    return fail(settled, [{message: `Component "${id}" is not on the canvas.`}])
  }
  return commitChange(settled, exercise, draft => {
    const node = draft.nodes.find(item => item.id === id)
    if (!node) return
    if (patch.label !== undefined) node.label = patch.label
    if (patch.config !== undefined) node.config = patch.config
  })
}

export function deleteNodes(history: History, ids: readonly string[], exercise?: DraftExercise): EditResult {
  const settled = settle(history, exercise)
  const known = new Set(settled.present.nodes.map(node => node.id))
  const missing = ids.find(id => !known.has(id))
  if (missing) return fail(settled, [{message: `Component "${missing}" is not on the canvas.`}])
  const remove = new Set(ids)
  return commitChange(settled, exercise, draft => {
    draft.nodes = draft.nodes.filter(node => !remove.has(node.id))
    draft.edges = draft.edges.filter(edge => !remove.has(edge.from) && !remove.has(edge.to))
    for (const id of ids) delete draft.view.positions[id]
    draft.view.groups = draft.view.groups.map(group => ({
      ...group,
      nodeIds: group.nodeIds.filter(nodeId => !remove.has(nodeId)),
    }))
  })
}

export function connect(
  history: History,
  from: string,
  operation: string,
  to: string,
  traffic: string | undefined,
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  return commitChange(settled, exercise, draft => {
    const edge: StudioDraft['edges'][number] = {id: freshId(draft, 'e'), from, to, operation}
    if (traffic) edge.traffic = traffic
    draft.edges.push(edge)
  })
}

export function updateEdge(
  history: History,
  id: string,
  patch: {operation?: string, traffic?: string | null},
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  if (!settled.present.edges.some(edge => edge.id === id)) {
    return fail(settled, [{message: `Connection "${id}" is not on the canvas.`}])
  }
  return commitChange(settled, exercise, draft => {
    const edge = draft.edges.find(item => item.id === id)
    if (!edge) return
    if (patch.operation !== undefined) edge.operation = patch.operation
    if (patch.traffic === null) delete edge.traffic
    else if (patch.traffic) edge.traffic = patch.traffic
  })
}

export function deleteEdge(history: History, id: string, exercise?: DraftExercise): EditResult {
  const settled = settle(history, exercise)
  if (!settled.present.edges.some(edge => edge.id === id)) {
    return fail(settled, [{message: `Connection "${id}" is not on the canvas.`}])
  }
  return commitChange(settled, exercise, draft => {
    draft.edges = draft.edges.filter(edge => edge.id !== id)
  })
}

export function addGroup(
  history: History,
  label: string,
  nodeIds: readonly string[],
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  return commitChange(settled, exercise, draft => {
    draft.view.groups.push({id: freshId(draft, 'g'), label, nodeIds: [...nodeIds]})
  })
}

export function updateGroup(
  history: History,
  id: string,
  patch: {label?: string, nodeIds?: string[]},
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  if (!settled.present.view.groups.some(group => group.id === id)) {
    return fail(settled, [{message: `Group "${id}" is not on the canvas.`}])
  }
  return commitChange(settled, exercise, draft => {
    const group = draft.view.groups.find(item => item.id === id)
    if (!group) return
    if (patch.label !== undefined) group.label = patch.label
    if (patch.nodeIds !== undefined) group.nodeIds = [...patch.nodeIds]
  })
}

export function deleteGroup(history: History, id: string, exercise?: DraftExercise): EditResult {
  const settled = settle(history, exercise)
  if (!settled.present.view.groups.some(group => group.id === id)) {
    return fail(settled, [{message: `Group "${id}" is not on the canvas.`}])
  }
  return commitChange(settled, exercise, draft => {
    draft.view.groups = draft.view.groups.filter(group => group.id !== id)
  })
}

export function addNote(
  history: History,
  text: string,
  at: Point | undefined,
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  return commitChange(settled, exercise, draft => {
    const note: StudioDraft['view']['notes'][number] = {id: freshId(draft, 'note'), text}
    if (at) {
      note.x = at[0]
      note.y = at[1]
    }
    draft.view.notes.push(note)
  })
}

export function updateNote(
  history: History,
  id: string,
  patch: {text?: string, at?: Point},
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  if (!settled.present.view.notes.some(note => note.id === id)) {
    return fail(settled, [{message: `Note "${id}" is not on the canvas.`}])
  }
  return commitChange(settled, exercise, draft => {
    const note = draft.view.notes.find(item => item.id === id)
    if (!note) return
    if (patch.text !== undefined) note.text = patch.text
    if (patch.at) {
      note.x = patch.at[0]
      note.y = patch.at[1]
    }
  })
}

export function recordAssumptions(
  history: History,
  assumptions: readonly string[],
  exercise?: DraftExercise,
): EditResult {
  const settled = settle(history, exercise)
  const next = assumptions.map(item => item.trim()).filter(item => item !== '')
  return commitChange(settled, exercise, draft => {
    draft.assumptions = next
  })
}

export function recordDecision(history: History, decision: string, exercise?: DraftExercise): EditResult {
  const settled = settle(history, exercise)
  return commitChange(settled, exercise, draft => {
    draft.decision = decision
  })
}

export function deleteNote(history: History, id: string, exercise?: DraftExercise): EditResult {
  const settled = settle(history, exercise)
  if (!settled.present.view.notes.some(note => note.id === id)) {
    return fail(settled, [{message: `Note "${id}" is not on the canvas.`}])
  }
  return commitChange(settled, exercise, draft => {
    draft.view.notes = draft.view.notes.filter(note => note.id !== id)
  })
}

export function setViewport(
  history: History,
  viewport: {x: number, y: number, zoom: number},
  exercise?: DraftExercise,
): EditResult {
  const draft = structuredClone(history.present)
  draft.view.viewport = {
    x: viewport.x,
    y: viewport.y,
    zoom: viewport.zoom,
  }
  const parsed = accept(draft, exercise)
  if (!parsed.ok) return fail(history, issues(parsed.errors))
  if (fingerprint(history.present) === fingerprint(parsed.document)) return {ok: true, history}
  return {ok: true, history: {...history, present: parsed.document}}
}

export function previewPositions(
  history: History,
  moves: readonly {id: string, position: Point}[],
  exercise?: DraftExercise,
): EditResult {
  if (moves.length === 0) return {ok: true, history}
  for (const move of moves) {
    if (!Number.isFinite(move.position[0]) || !Number.isFinite(move.position[1])) {
      return fail(history, [{message: 'A position must be a pair of finite numbers.'}])
    }
    const known = history.present.nodes.some(node => node.id === move.id)
      || history.present.view.notes.some(note => note.id === move.id)
    if (!known) return fail(history, [{message: `Component "${move.id}" is not on the canvas.`}])
  }
  const before = history.before ?? structuredClone(history.present)
  const draft = structuredClone(history.present)
  for (const move of moves) {
    const note = draft.view.notes.find(item => item.id === move.id)
    if (note) {
      note.x = move.position[0]
      note.y = move.position[1]
      continue
    }
    draft.view.positions[move.id] = [move.position[0], move.position[1]]
  }
  const parsed = accept(draft, exercise)
  if (!parsed.ok) return fail(history, issues(parsed.errors))
  return {ok: true, history: {...history, before, present: parsed.document}}
}

export function operationsBetween(sourceType: string, targetType: string): string[] {
  const source = componentType(sourceType) as RegistryType | null
  const target = componentType(targetType) as RegistryType | null
  if (!source || !target) return []
  return source.produces.filter(operation => target.accepts.includes(operation))
}

export function operationsFrom(sourceType: string): string[] {
  const source = componentType(sourceType) as RegistryType | null
  return source ? [...source.produces] : []
}

export function normalizeDesign(document: StudioDraft) {
  const parsed = accept(document)
  if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
  const nodes = [...parsed.document.nodes].sort((left, right) => {
    const type = left.type < right.type ? -1 : left.type > right.type ? 1 : 0
    if (type !== 0) return type
    const label = left.label < right.label ? -1 : left.label > right.label ? 1 : 0
    if (label !== 0) return label
    const config = JSON.stringify(left.config).localeCompare(JSON.stringify(right.config))
    if (config !== 0) return config
    return left.id < right.id ? -1 : left.id > right.id ? 1 : 0
  })
  const alias = new Map(nodes.map((node, index) => [node.id, 'a' + (index + 1)]))
  const edges = parsed.document.edges.map(edge => ({
    from: alias.get(edge.from),
    to: alias.get(edge.to),
    operation: edge.operation,
    traffic: edge.traffic ?? null,
  }))
  edges.sort((left, right) => JSON.stringify(left).localeCompare(JSON.stringify(right)))
  return {
    nodes: nodes.map(node => ({
      alias: alias.get(node.id),
      type: node.type,
      label: node.label,
      config: node.config,
    })),
    edges,
  }
}

export function sameDocument(left: StudioDraft, right: StudioDraft): boolean {
  return serializeDraft(left) === serializeDraft(right)
}
