import {useCallback, useEffect, useId, useRef, useState} from 'react'
import {systemDesignPath} from '../../route'
import {librarySections, type LibraryType} from '../../../studio-core/components/registry.mjs'
import {blankDraft, parseDraft, serializeDraft, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {Panel} from './Panel'

const sections = librarySections()

function matches(type: LibraryType, needle: string) {
  if (!needle) return true
  return type.label.toLowerCase().includes(needle) || type.key.includes(needle)
}

function nextNodeId(draft: StudioDraft) {
  const used = new Set(draft.nodes.map(node => node.id))
  let number = draft.nodes.length + 1
  let id = `n${number}`
  while (used.has(id)) {
    number += 1
    id = `n${number}`
  }
  return id
}

function addType(draft: StudioDraft, type: LibraryType): StudioDraft {
  const copy = structuredClone(draft)
  copy.nodes.push({id: nextNodeId(copy), type: type.key, label: type.label, config: {}})
  copy.revision += 1
  const parsed = parseDraft(copy)
  if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
  return parsed.document
}

export function Library() {
  const designTitle = useId()
  const search = useRef<HTMLInputElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState(() => blankDraft())
  const [open, setOpen] = useState<LibraryType | null>(null)
  const needle = query.trim().toLowerCase()
  const bytes = serializeDraft(draft)

  useEffect(() => {
    document.title = 'Component library · Algo Ninja'
  }, [])

  const close = useCallback(() => {
    setOpen(null)
    const button = opener.current
    window.setTimeout(() => button?.focus(), 0)
  }, [])

  useEffect(() => {
    if (!open || matches(open, needle)) return
    setOpen(null)
    search.current?.focus()
  }, [needle, open])

  const visible = sections.flatMap(section => {
    const types = section.types.filter(type => matches(type, needle))
    return types.length === 0 ? [] : [{id: section.id, label: section.label, types}]
  })

  return <main className="reader library">
    <p><a className="design-back" href={systemDesignPath()}>All questions</a></p>
    <h1>Component library</h1>
    <p>AWS, Google Cloud, and Azure names are notes beside a type. Opening one does not add a component or change the design.</p>
    <form role="search" onSubmit={event => event.preventDefault()}>
      <label className="library-search">
        Search components
        <input ref={search} type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
    </form>
    {visible.map(section => <section key={section.id}>
        <h2>{section.label}</h2>
        <ul className="library-types">
          {section.types.map(type => <li key={type.key}>
            <span>{type.label}</span>
            <button type="button" onClick={() => setDraft(current => addType(current, type))}>
              Add {type.label}
            </button>
            <button
              type="button"
              aria-expanded={open?.key === type.key}
              aria-controls={open?.key === type.key ? 'library-panel' : undefined}
              onClick={event => {
                opener.current = event.currentTarget
                setOpen(type)
              }}
            >{type.label} information</button>
          </li>)}
        </ul>
      </section>)}
    {visible.length === 0 ? <p>No components match that search.</p> : null}
    <section aria-labelledby={designTitle}>
      <h2 id={designTitle}>Design</h2>
      {draft.nodes.length === 0
        ? <p>Nothing added.</p>
        : <ul>{draft.nodes.map(node => <li key={node.id}>{node.label}</li>)}</ul>}
    </section>
    <p className="library-bytes" aria-hidden="true">{bytes}</p>
    {open ? <Panel type={open} onClose={close} /> : null}
  </main>
}
