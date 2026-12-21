import {useState, type FormEvent} from 'react'
import {TRAFFIC_CLASSES} from '../../../studio-core/schemas/draft.mjs'
import {operationsBetween, type StudioDraft} from '../canvas/commands'
import {componentOption} from '../canvas/labels'
import type {Selection} from '../canvas/useStudio'

const trafficClasses = TRAFFIC_CLASSES as readonly string[]

export function ListEditor({
  draft,
  onSelect,
  onConnect,
  onDeleteNode,
  onDeleteEdge,
  onAddGroup,
  onDeleteGroup,
  onAddNote,
  onDeleteNote,
  evidenceNodes = [],
  evidenceEdges = [],
  focusId = null,
}: {
  draft: StudioDraft
  onSelect: (selection: Selection) => void
  onConnect: (from: string, operation: string, to: string, traffic?: string) => void
  onDeleteNode: (id: string) => void
  onDeleteEdge: (id: string) => void
  onAddGroup: (label: string, nodeIds: string[]) => void
  onDeleteGroup: (id: string) => void
  onAddNote: (text: string, at?: [number, number]) => void
  onDeleteNote: (id: string) => void
  evidenceNodes?: readonly string[]
  evidenceEdges?: readonly string[]
  focusId?: string | null
}) {
  const [source, setSource] = useState('')
  const [target, setTarget] = useState('')
  const [operation, setOperation] = useState('')
  const [traffic, setTraffic] = useState('')
  const [groupLabel, setGroupLabel] = useState('')
  const [members, setMembers] = useState<string[]>([])
  const [noteText, setNoteText] = useState('')
  const [noteX, setNoteX] = useState('')
  const [noteY, setNoteY] = useState('')

  const sourceNode = draft.nodes.find(node => node.id === source)
  const targetNode = draft.nodes.find(node => node.id === target)
  const allowed = sourceNode && targetNode ? operationsBetween(sourceNode.type, targetNode.type) : []
  const operationValue = allowed.includes(operation) ? operation : ''

  function submitConnection(event: FormEvent) {
    event.preventDefault()
    if (!source || !operationValue || !target) return
    onConnect(source, operationValue, target, traffic || undefined)
  }

  function submitGroup(event: FormEvent) {
    event.preventDefault()
    const label = groupLabel.trim()
    if (!label) return
    onAddGroup(label, members)
    setGroupLabel('')
    setMembers([])
  }

  function submitNote(event: FormEvent) {
    event.preventDefault()
    const text = noteText.trim()
    if (!text) return
    const x = noteX.trim()
    const y = noteY.trim()
    const at = x !== '' && y !== '' && Number.isFinite(Number(x)) && Number.isFinite(Number(y))
      ? [Number(x), Number(y)] as [number, number]
      : undefined
    onAddNote(text, at)
    setNoteText('')
    setNoteX('')
    setNoteY('')
  }

  return <section aria-label="Editing">
    <h2 id="studio-editing" tabIndex={-1}>Editing</h2>
    <form onSubmit={submitConnection}>
      <label className="studio-field">Source
        <select value={source} onChange={event => setSource(event.target.value)}>
          <option value="">Choose a component</option>
          {draft.nodes.map(node => <option key={node.id} value={node.id}>{componentOption(node)}</option>)}
        </select>
      </label>
      <label className="studio-field">Operation
        <select value={operationValue} onChange={event => setOperation(event.target.value)}>
          <option value="">Choose an operation</option>
          {allowed.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="studio-field">Target
        <select value={target} onChange={event => setTarget(event.target.value)}>
          <option value="">Choose a component</option>
          {draft.nodes.map(node => <option key={node.id} value={node.id}>{componentOption(node)}</option>)}
        </select>
      </label>
      <label className="studio-field">Traffic
        <select value={traffic} onChange={event => setTraffic(event.target.value)}>
          <option value="">None</option>
          {trafficClasses.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <button type="submit" disabled={!source || !operationValue || !target}>Connect</button>
    </form>

    <form onSubmit={submitGroup}>
      <label className="studio-field">Group label
        <input value={groupLabel} onChange={event => setGroupLabel(event.target.value)} />
      </label>
      <fieldset>
        <legend>Group members</legend>
        {draft.nodes.map(node => {
          const name = componentOption(node)
          return <label key={node.id} className="studio-check">
            <input
              type="checkbox"
              checked={members.includes(node.id)}
              onChange={event => {
                setMembers(current => event.target.checked
                  ? [...current, node.id]
                  : current.filter(id => id !== node.id))
              }}
            />
            Include {name}
          </label>
        })}
      </fieldset>
      <button type="submit" disabled={!groupLabel.trim()}>Create group</button>
    </form>

    <form onSubmit={submitNote}>
      <label className="studio-field">Note text
        <input value={noteText} onChange={event => setNoteText(event.target.value)} />
      </label>
      <label className="studio-field">Note X
        <input inputMode="decimal" value={noteX} onChange={event => setNoteX(event.target.value)} />
      </label>
      <label className="studio-field">Note Y
        <input inputMode="decimal" value={noteY} onChange={event => setNoteY(event.target.value)} />
      </label>
      <button type="submit" disabled={!noteText.trim()}>Add note</button>
    </form>

    <h3>Components</h3>
    <ul className="studio-items">
      {draft.nodes.map(node => {
        const name = componentOption(node)
        const marked = evidenceNodes.includes(node.id)
        return <li key={node.id} data-evidence-node={marked ? node.id : undefined}>
          <button
            type="button"
            aria-current={focusId === node.id ? 'true' : undefined}
            onClick={() => onSelect({kind: 'node', id: node.id})}
          >Edit {name}</button>
          {marked ? <span className="studio-evidence-label">Evidence</span> : null}
          <button type="button" onClick={() => onDeleteNode(node.id)}>Delete {name}</button>
        </li>
      })}
    </ul>
    <h3>Connections</h3>
    <ul className="studio-items">
      {draft.edges.map(edge => {
        const from = draft.nodes.find(node => node.id === edge.from)
        const to = draft.nodes.find(node => node.id === edge.to)
        const name = `${edge.operation} from ${from?.label ?? edge.from} to ${to?.label ?? edge.to}`
        const marked = evidenceEdges.includes(edge.id)
        return <li key={edge.id} data-evidence-edge={marked ? edge.id : undefined}>
          <button type="button" onClick={() => onSelect({kind: 'edge', id: edge.id})}>Edit {name}</button>
          {marked ? <span className="studio-evidence-label">Evidence</span> : null}
          <button type="button" onClick={() => onDeleteEdge(edge.id)}>Delete {name}</button>
        </li>
      })}
    </ul>
    <h3>Groups</h3>
    <ul className="studio-items">
      {draft.view.groups.map(group => <li key={group.id}>
        <button type="button" onClick={() => onSelect({kind: 'group', id: group.id})}>Edit {group.label}</button>
        <button type="button" onClick={() => onDeleteGroup(group.id)}>Delete {group.label}</button>
      </li>)}
    </ul>
    <h3>Notes</h3>
    <ul className="studio-items">
      {draft.view.notes.map(note => <li key={note.id}>
        <button type="button" onClick={() => onSelect({kind: 'note', id: note.id})}>Edit {note.text}</button>
        <button type="button" onClick={() => onDeleteNote(note.id)}>Delete {note.text}</button>
      </li>)}
    </ul>
  </section>
}
