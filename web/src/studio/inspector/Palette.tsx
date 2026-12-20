import {useState} from 'react'
import {componentRegistry, type RegistryComponent} from '../../../studio-core/model/registry.mjs'
import {groupLabel, typeLabel} from '../canvas/labels'

export function Palette({
  allowed,
  onAdd,
  onArm,
}: {
  allowed: readonly string[]
  onAdd: (key: string, label: string) => void
  onArm: (key: string, label: string, button: HTMLButtonElement) => void
}) {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const groups: {id: string, label: string, types: RegistryComponent[]}[] = []
  for (const type of componentRegistry().types) {
    if (!allowed.includes(type.key)) continue
    const label = typeLabel(type.key)
    if (needle && !label.toLowerCase().includes(needle) && !type.key.includes(needle)) continue
    let group = groups.find(item => item.id === type.group)
    if (!group) {
      group = {id: type.group, label: groupLabel(type.group), types: []}
      groups.push(group)
    }
    group.types.push(type)
  }

  return <div>
    <h2 id="studio-components" tabIndex={-1}>Components</h2>
    <form role="search" onSubmit={event => event.preventDefault()}>
      <label className="studio-field">
        Search components
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
    </form>
    {groups.map(group => <div key={group.id}>
      <h3>{group.label}</h3>
      <ul className="studio-palette">
        {group.types.map(type => {
          const label = typeLabel(type.key)
          return <li key={type.key}>
            <span>{label}</span>
            <button
              type="button"
              draggable
              onDragStart={event => {
                event.dataTransfer.setData('application/algo-dojo', type.key)
                event.dataTransfer.setData('text/plain', type.key)
                event.dataTransfer.effectAllowed = 'copy'
              }}
              onClick={() => onAdd(type.key, label)}
            >Add {label}</button>
            <button type="button" onClick={event => onArm(type.key, label, event.currentTarget)}>
              Place {label}
            </button>
          </li>
        })}
      </ul>
    </div>)}
    {groups.length === 0 ? <p>No components match that search.</p> : null}
  </div>
}
