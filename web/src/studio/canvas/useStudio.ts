import {useEffect, useRef, useState} from 'react'
import {blankDraft} from '../../../studio-core/model/draft.mjs'
import {
  addGroup,
  addNode,
  addNote,
  canRedo,
  canUndo,
  connect,
  deleteEdge,
  deleteGroup,
  deleteNodes,
  deleteNote,
  endGesture,
  recordAssumptions,
  recordDecision,
  openHistory,
  previewPositions,
  redo,
  setViewport,
  undo,
  updateEdge,
  updateGroup,
  updateNode,
  updateNote,
  type DraftExercise,
  type EditResult,
  type History,
  type Point,
  type StudioDraft,
} from './commands'

export type Selection =
  | {kind: 'node', id: string}
  | {kind: 'edge', id: string}
  | {kind: 'note', id: string}
  | {kind: 'group', id: string}

export function useStudio(exercise: DraftExercise) {
  const [history, setHistory] = useState(() => openHistory(blankDraft(exercise.id), exercise))
  const historyRef = useRef(history)
  historyRef.current = history
  const [error, setError] = useState('')
  const [selection, setSelection] = useState<Selection | null>(null)

  function run(apply: (current: History) => EditResult): boolean {
    const result = apply(historyRef.current)
    historyRef.current = result.history
    setHistory(result.history)
    setError(result.ok ? '' : result.errors.map(item => item.message).join(' '))
    return result.ok
  }

  useEffect(() => {
    if (!selection) return
    const draft = history.present
    const exists = selection.kind === 'node'
      ? draft.nodes.some(node => node.id === selection.id)
      : selection.kind === 'edge'
        ? draft.edges.some(edge => edge.id === selection.id)
        : selection.kind === 'note'
          ? draft.view.notes.some(note => note.id === selection.id)
          : draft.view.groups.some(group => group.id === selection.id)
    if (!exists) setSelection(null)
  }, [history, selection])

  function select(next: Selection | null, focus = false) {
    setSelection(current => {
      if (!current && !next) return current
      if (current && next && current.kind === next.kind && current.id === next.id) return current
      return next
    })
    if (!focus || !next || (next.kind !== 'node' && next.kind !== 'note')) return
    const id = next.id
    window.setTimeout(() => {
      document.querySelector<HTMLElement>(`.react-flow__node[data-id="${id}"]`)?.focus()
    }, 0)
  }

  function restore(document: StudioDraft) {
    let next: History
    try {
      next = openHistory(document, exercise)
    } catch {
      return false
    }
    historyRef.current = next
    setHistory(next)
    setError('')
    setSelection(null)
    return true
  }

  return {
    document: history.present,
    settled: history.before === null,
    error,
    selection,
    canUndo: canUndo(history),
    canRedo: canRedo(history),
    select,
    restore,
    addNode(type: string, label: string, position: Point) {
      return run(current => addNode(current, type, position, label, exercise))
    },
    updateNode(id: string, patch: {label?: string, config?: Record<string, string | number>}) {
      return run(current => updateNode(current, id, patch, exercise))
    },
    deleteNodes(ids: string[]) {
      return run(current => deleteNodes(current, ids, exercise))
    },
    connect(from: string, operation: string, to: string, traffic?: string) {
      return run(current => connect(current, from, operation, to, traffic, exercise))
    },
    updateEdge(id: string, patch: {operation?: string, traffic?: string | null}) {
      return run(current => updateEdge(current, id, patch, exercise))
    },
    deleteEdge(id: string) {
      return run(current => deleteEdge(current, id, exercise))
    },
    addGroup(label: string, nodeIds: string[]) {
      return run(current => addGroup(current, label, nodeIds, exercise))
    },
    updateGroup(id: string, patch: {label?: string, nodeIds?: string[]}) {
      return run(current => updateGroup(current, id, patch, exercise))
    },
    deleteGroup(id: string) {
      return run(current => deleteGroup(current, id, exercise))
    },
    addNote(text: string, at?: Point) {
      return run(current => addNote(current, text, at, exercise))
    },
    updateNote(id: string, patch: {text?: string, at?: Point}) {
      return run(current => updateNote(current, id, patch, exercise))
    },
    deleteNote(id: string) {
      return run(current => deleteNote(current, id, exercise))
    },
    recordAssumptions(assumptions: string[]) {
      return run(current => recordAssumptions(current, assumptions, exercise))
    },
    recordDecision(decision: string) {
      return run(current => recordDecision(current, decision, exercise))
    },
    preview(moves: {id: string, position: Point}[], dragging: boolean) {
      return run(current => {
        const next = previewPositions(current, moves, exercise)
        if (!next.ok || dragging) return next
        return {ok: true, history: endGesture(next.history, exercise)}
      })
    },
    undo() {
      run(current => ({ok: true, history: undo(current)}))
    },
    redo() {
      run(current => ({ok: true, history: redo(current, exercise)}))
    },
    rememberViewport(viewport: {x: number, y: number, zoom: number}) {
      run(current => setViewport(current, viewport, exercise))
    },
  }
}

export type StudioApi = ReturnType<typeof useStudio>
