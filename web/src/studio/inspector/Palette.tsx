import {librarySections, type LibraryType} from '../../../studio-core/components/registry.mjs'
import {Panel} from '../library/Panel'
import {Glyph} from '../canvas/Glyph'
import {useRef, useState} from 'react'
import {componentRegistry, type RegistryComponent} from '../../../studio-core/model/registry.mjs'
import {groupLabel, typeLabel} from '../canvas/labels'

const library = librarySections().flatMap(section => section.types)

export function Palette({
  allowed,
  onAdd,
  onArm,
}: {
  allowed: readonly string[]
  onAdd: (key: string, label: string) => void
  onArm: (key: string, label: string, button: HTMLButtonElement) => void
}) {
  const [info, setInfo] = useState<LibraryType | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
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

  return <div className="component-picker">
    <h2 id="studio-components" tabIndex={-1}>Components</h2>
    <form role="search" onSubmit={event => event.preventDefault()}>
      <label className="studio-field">
        Search components
        <input type="search" placeholder="Filter by name" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
    </form>
    {groups.map(group => <div key={group.id}>
      <h3>{group.label}</h3>
      <ul className="studio-palette">
        {group.types.map(type => {
          const label = typeLabel(type.key)
          const details = library.find(item => item.key === type.key)
          return <li key={type.key} data-group={group.id}>
            <button
              type="button"
              className="add-part"
              aria-label={'Add ' + label}
              title={'Drag or click to add ' + label}
              draggable
              onDragStart={event => {
                event.dataTransfer.setData('application/algo-dojo', type.key)
                event.dataTransfer.setData('text/plain', type.key)
                event.dataTransfer.effectAllowed = 'copy'
              }}
              onClick={() => onAdd(type.key, label)}
            ><Glyph name={type.key} />{label}</button>
            <button type="button" aria-label={'Place ' + label} title={'Place ' + label + ' on the canvas'}
              onClick={event => onArm(type.key, label, event.currentTarget)}>
              <Glyph name="place" />
            </button>
            {details && <button type="button" title={'About ' + label} aria-label={'About ' + label}
              aria-haspopup="dialog" onClick={event => {
                trigger.current = event.currentTarget
                setInfo(details)
              }}><Glyph name="info" /></button>}
          </li>
        })}
      </ul>
    </div>)}
    {info && <div className="library"><Panel type={info} onClose={() => {
      setInfo(null)
      trigger.current?.focus()
    }} /></div>}
    {groups.length === 0 ? <p>No components match that search.</p> : null}
  </div>
}
