import {useState, type FormEvent} from 'react'
import {TRAFFIC_CLASSES} from '../../../studio-core/schemas/draft.mjs'
import {componentType} from '../../../studio-core/model/registry.mjs'
import {operationsBetween, type Point, type StudioDraft} from '../canvas/commands'
import {componentOption, propertyLabel, typeLabel} from '../canvas/labels'
import type {Selection} from '../canvas/useStudio'

const trafficClasses = TRAFFIC_CLASSES as readonly string[]

type PropertyField = {
  name: string
  type: string
  enum?: readonly string[]
}

function fieldsOf(typeKey: string): PropertyField[] {
  const type = componentType(typeKey) as {properties?: PropertyField[]} | null
  return type?.properties ?? []
}

function NodeSettings({
  draft,
  id,
  onUpdate,
  onMove,
  onDelete,
}: {
  draft: StudioDraft
  id: string
  onUpdate: (id: string, patch: {label?: string, config?: Record<string, string | number>}) => void
  onMove: (id: string, position: Point) => void
  onDelete: (id: string) => void
}) {
  const node = draft.nodes.find(item => item.id === id)
  const point = node ? draft.view.positions[node.id] : undefined
  const properties = node ? fieldsOf(node.type) : []
  const [label, setLabel] = useState(node?.label ?? '')
  const [enums, setEnums] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    if (!node) return initial
    for (const property of properties) {
      if (property.type !== 'string') continue
      const value = node.config[property.name]
      initial[property.name] = typeof value === 'string' ? value : ''
    }
    return initial
  })
  const [numbers, setNumbers] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    if (!node) return initial
    for (const property of properties) {
      if (property.type !== 'integer') continue
      const value = node.config[property.name]
      initial[property.name] = typeof value === 'number' ? String(value) : ''
    }
    return initial
  })
  const [posX, setPosX] = useState(point ? String(point[0]) : '0')
  const [posY, setPosY] = useState(point ? String(point[1]) : '0')
  if (!node) return null
  const current = node
  const name = componentOption(current)

  function apply(event: FormEvent) {
    event.preventDefault()
    const config: Record<string, string | number> = {}
    for (const property of properties) {
      if (property.type === 'string') {
        if (enums[property.name]) config[property.name] = enums[property.name]
        continue
      }
      if (property.type !== 'integer') continue
      const raw = (numbers[property.name] ?? '').trim()
      if (/^-?\d+$/.test(raw)) config[property.name] = Number(raw)
    }
    onUpdate(current.id, {label, config})
  }

  function move(event: FormEvent) {
    event.preventDefault()
    const x = Number(posX)
    const y = Number(posY)
    if (!Number.isFinite(x) || !Number.isFinite(y)) return
    onMove(current.id, [x, y])
  }

  return <>
    <form onSubmit={apply}>
      <label className="studio-field">Label
        <input value={label} onChange={event => setLabel(event.target.value)} />
      </label>
      <p>Type <span>{typeLabel(node.type)}</span></p>
      {properties.map(property => property.type === 'string' ? <fieldset key={property.name}>
        <legend>{propertyLabel(property.name)}</legend>
        <label className="studio-check">
          <input
            type="radio"
            name={`${node.id}-${property.name}`}
            checked={!enums[property.name]}
            onChange={() => setEnums(current => ({...current, [property.name]: ''}))}
          />
          Unset
        </label>
        {(property.enum ?? []).map(value => <label key={value} className="studio-check">
          <input
            type="radio"
            name={`${node.id}-${property.name}`}
            checked={enums[property.name] === value}
            onChange={() => setEnums(current => ({...current, [property.name]: value}))}
          />
          {value}
        </label>)}
      </fieldset> : <label key={property.name} className="studio-field">{propertyLabel(property.name)}
        <input
          inputMode="numeric"
          value={numbers[property.name] ?? ''}
          onChange={event => setNumbers(current => ({...current, [property.name]: event.target.value}))}
        />
      </label>)}
      <button type="submit">Apply settings</button>
    </form>
    <form onSubmit={move}>
      <label className="studio-field">Position X
        <input inputMode="decimal" value={posX} onChange={event => setPosX(event.target.value)} />
      </label>
      <label className="studio-field">Position Y
        <input inputMode="decimal" value={posY} onChange={event => setPosY(event.target.value)} />
      </label>
      <button type="submit">Move component</button>
    </form>
    <button type="button" onClick={() => onDelete(node.id)}>Delete {name}</button>
  </>
}

function EdgeSettings({
  draft,
  id,
  onUpdate,
  onDelete,
}: {
  draft: StudioDraft
  id: string
  onUpdate: (id: string, patch: {operation?: string, traffic?: string | null}) => void
  onDelete: (id: string) => void
}) {
  const edge = draft.edges.find(item => item.id === id)
  const from = draft.nodes.find(node => node.id === edge?.from)
  const to = draft.nodes.find(node => node.id === edge?.to)
  const operations = from && to ? operationsBetween(from.type, to.type) : []
  const [operation, setOperation] = useState(edge?.operation ?? '')
  const [traffic, setTraffic] = useState(edge?.traffic ?? '')
  if (!edge || !from || !to) return null
  const name = `${edge.operation} from ${from.label} to ${to.label}`
  return <form onSubmit={event => {
    event.preventDefault()
    if (!operation) return
    onUpdate(edge.id, {operation, traffic: traffic || null})
  }}>
    <label className="studio-field">Operation
      <select value={operation} onChange={event => setOperation(event.target.value)}>
        {operations.map(item => <option key={item} value={item}>{item}</option>)}
      </select>
    </label>
    <label className="studio-field">Traffic
      <select value={traffic} onChange={event => setTraffic(event.target.value)}>
        <option value="">None</option>
        {trafficClasses.map(item => <option key={item} value={item}>{item}</option>)}
      </select>
    </label>
    <button type="submit">Apply settings</button>
    <button type="button" onClick={() => onDelete(edge.id)}>Delete {name}</button>
  </form>
}

function GroupSettings({
  draft,
  id,
  onUpdate,
  onDelete,
}: {
  draft: StudioDraft
  id: string
  onUpdate: (id: string, patch: {label?: string, nodeIds?: string[]}) => void
  onDelete: (id: string) => void
}) {
  const group = draft.view.groups.find(item => item.id === id)
  const [label, setLabel] = useState(group?.label ?? '')
  const [members, setMembers] = useState<string[]>(group?.nodeIds ?? [])
  if (!group) return null
  return <form onSubmit={event => {
    event.preventDefault()
    onUpdate(group.id, {label, nodeIds: members})
  }}>
    <label className="studio-field">Group label
      <input value={label} onChange={event => setLabel(event.target.value)} />
    </label>
    {draft.nodes.map(node => <label key={node.id} className="studio-check">
      <input
        type="checkbox"
        checked={members.includes(node.id)}
        onChange={event => setMembers(current => event.target.checked
          ? [...current, node.id]
          : current.filter(item => item !== node.id))}
      />
      Include {componentOption(node)}
    </label>)}
    <button type="submit">Apply settings</button>
    <button type="button" onClick={() => onDelete(group.id)}>Delete {group.label}</button>
  </form>
}

function NoteSettings({
  draft,
  id,
  onUpdate,
  onDelete,
}: {
  draft: StudioDraft
  id: string
  onUpdate: (id: string, patch: {text?: string, at?: Point}) => void
  onDelete: (id: string) => void
}) {
  const note = draft.view.notes.find(item => item.id === id)
  const [text, setText] = useState(note?.text ?? '')
  const [posX, setPosX] = useState(note?.x === undefined ? '' : String(note.x))
  const [posY, setPosY] = useState(note?.y === undefined ? '' : String(note.y))
  if (!note) return null
  return <form onSubmit={event => {
    event.preventDefault()
    const x = Number(posX)
    const y = Number(posY)
    const at = Number.isFinite(x) && Number.isFinite(y) ? [x, y] as Point : undefined
    onUpdate(note.id, at ? {text, at} : {text})
  }}>
    <label className="studio-field">Note text
      <input value={text} onChange={event => setText(event.target.value)} />
    </label>
    <label className="studio-field">Note X
      <input inputMode="decimal" value={posX} onChange={event => setPosX(event.target.value)} />
    </label>
    <label className="studio-field">Note Y
      <input inputMode="decimal" value={posY} onChange={event => setPosY(event.target.value)} />
    </label>
    <button type="submit">Apply settings</button>
    <button type="button" onClick={() => onDelete(note.id)}>Delete {note.text}</button>
  </form>
}

export function Properties({
  draft,
  selection,
  onUpdateNode,
  onMove,
  onDeleteNode,
  onUpdateEdge,
  onDeleteEdge,
  onUpdateGroup,
  onDeleteGroup,
  onUpdateNote,
  onDeleteNote,
}: {
  draft: StudioDraft
  selection: Selection | null
  onUpdateNode: (id: string, patch: {label?: string, config?: Record<string, string | number>}) => void
  onMove: (id: string, position: Point) => void
  onDeleteNode: (id: string) => void
  onUpdateEdge: (id: string, patch: {operation?: string, traffic?: string | null}) => void
  onDeleteEdge: (id: string) => void
  onUpdateGroup: (id: string, patch: {label?: string, nodeIds?: string[]}) => void
  onDeleteGroup: (id: string) => void
  onUpdateNote: (id: string, patch: {text?: string, at?: Point}) => void
  onDeleteNote: (id: string) => void
}) {
  const key = selection ? `${selection.kind}:${selection.id}:${draft.revision}` : 'none'
  return <section aria-label="Properties">
    <h2 id="studio-properties" tabIndex={-1}>Properties</h2>
    {!selection ? <p>Select a component to edit its settings.</p> : null}
    {selection?.kind === 'node' ? <NodeSettings
      key={key}
      draft={draft}
      id={selection.id}
      onUpdate={onUpdateNode}
      onMove={onMove}
      onDelete={onDeleteNode}
    /> : null}
    {selection?.kind === 'edge' ? <EdgeSettings
      key={key}
      draft={draft}
      id={selection.id}
      onUpdate={onUpdateEdge}
      onDelete={onDeleteEdge}
    /> : null}
    {selection?.kind === 'group' ? <GroupSettings
      key={key}
      draft={draft}
      id={selection.id}
      onUpdate={onUpdateGroup}
      onDelete={onDeleteGroup}
    /> : null}
    {selection?.kind === 'note' ? <NoteSettings
      key={key}
      draft={draft}
      id={selection.id}
      onUpdate={onUpdateNote}
      onDelete={onDeleteNote}
    /> : null}
  </section>
}
