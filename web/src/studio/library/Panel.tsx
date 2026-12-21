import {useEffect, useId, useRef, useState} from 'react'
import type {LibraryType} from '../../../studio-core/components/registry.mjs'

function providerDomId(provider: string) {
  return 'library-provider-' + provider.toLowerCase().replace(/[^a-z]+/g, '-')
}

export function Panel({type, onClose}: {type: LibraryType, onClose: () => void}) {
  const titleId = useId()
  const dialog = useRef<HTMLDivElement>(null)
  const detail = useRef<HTMLDivElement>(null)
  const providerButtons = useRef(new Map<string, HTMLButtonElement>())
  const providerRef = useRef<string | null>(null)
  const [provider, setProvider] = useState<string | null>(null)
  const openProvider = type.providers.find(item => item.provider === provider) ?? null

  function showProvider(name: string) {
    providerRef.current = name
    setProvider(name)
  }

  function hideProvider(name: string, returnFocus: boolean) {
    providerRef.current = null
    setProvider(null)
    if (returnFocus) providerButtons.current.get(name)?.focus()
  }

  useEffect(() => {
    const first = dialog.current?.querySelector<HTMLElement>('.library-providers button')
    ;(first ?? dialog.current)?.focus()
  }, [])

  useEffect(() => {
    if (provider) detail.current?.focus()
  }, [provider])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        const name = providerRef.current
        if (name) hideProvider(name, true)
        else onClose()
        return
      }
      if (event.key !== 'Tab') return
      const node = dialog.current
      if (!node) return
      const items = [...node.querySelectorAll<HTMLElement>('button, a[href]')]
        .filter(item => !item.hasAttribute('disabled'))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return <div className="library-backdrop" onMouseDown={onClose}>
    <div
      className="library-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      id="library-panel"
      tabIndex={-1}
      ref={dialog}
      onMouseDown={event => event.stopPropagation()}
    >
      <h2 id={titleId}>{type.label}</h2>
      <p>{type.purpose}</p>
      <h3>Tradeoffs</h3>
      <ul>
        {type.tradeoffs.map(tradeoff => <li key={tradeoff}>{tradeoff}</li>)}
      </ul>
      {type.roles.map(role => <p key={role.role}>{role.summary}</p>)}
      {type.relationships.map(relationship => <p key={relationship.name}>{relationship.summary}</p>)}
      <h3>Providers</h3>
      <div className="library-providers">
        {type.providers.map(item => {
          const expanded = provider === item.provider
          return <button
            key={item.provider}
            type="button"
            aria-expanded={expanded}
            aria-controls={providerDomId(item.provider)}
            ref={node => {
              if (node) providerButtons.current.set(item.provider, node)
              else providerButtons.current.delete(item.provider)
            }}
            onClick={() => {
              if (providerRef.current === item.provider) hideProvider(item.provider, false)
              else showProvider(item.provider)
            }}
          >{item.provider}</button>
        })}
      </div>
      {openProvider && <div
        id={providerDomId(openProvider.provider)}
        ref={detail}
        tabIndex={-1}
        role="region"
        aria-label={openProvider.provider}
      >
        {openProvider.note
          ? <>
            <p>{openProvider.note}</p>
            <p>{openProvider.caveat}</p>
            <p>Reviewed {openProvider.reviewed}.</p>
          </>
          : <ul>
            {openProvider.matches.map(match => <li key={match.service}>
              <a href={match.link} target="_blank" rel="noreferrer noopener">{match.service}</a>
              <p>{match.caveat}</p>
              <p>Reviewed {match.reviewed}.</p>
            </li>)}
          </ul>}
        <button type="button" onClick={() => hideProvider(openProvider.provider, true)}>
          Dismiss {openProvider.provider}
        </button>
      </div>}
      <button type="button" onClick={onClose}>Close</button>
    </div>
  </div>
}
