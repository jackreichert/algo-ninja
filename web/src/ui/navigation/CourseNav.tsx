import {useRef, useState, type KeyboardEvent, type ReactNode} from 'react'
import catalog from '../../generated.json'
import {followKata, kataPath, showKata} from '../../route'
import {sheetMark, solvedWhen} from '../sheet-mark'

type Kata = typeof catalog[number]

export function useCourseNav({kata, onPick, languageMark, solvedAt}: {
  kata: Kata
  onPick: (slug: string) => void
  languageMark: (id: string, lang: 'js' | 'py') => 'open' | 'solved'
  solvedAt: (id: string, lang: 'js' | 'py') => string | undefined
}): {browse: ReactNode, catalog: ReactNode, trail: ReactNode} {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const picking = useRef(false)
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('')
  const index = catalog.findIndex(item => item.slug === kata.slug)
  const previous = index > 0 ? catalog[index - 1] : null
  const next = index >= 0 && index + 1 < catalog.length ? catalog[index + 1] : null
  const position = index >= 0 ? `Kata ${String(index + 1).padStart(2, '0')} of ${catalog.length}` : kata.id
  const needle = query.trim().toLowerCase()
  const matches = catalog.filter(item =>
    (!level || level === item.difficulty) &&
    [item.id, item.title, item.slug].some(value => value.toLowerCase().includes(needle)))

  function open() {
    dialog.current?.showModal()
    // Focus synchronously so a delayed callback cannot steal the first Tab.
    search.current?.focus()
  }

  function onClose() {
    if (picking.current) {
      picking.current = false
      return
    }
    opener.current?.focus()
  }

  function choose(slug: string) {
    picking.current = true
    dialog.current?.close()
    onPick(slug)
    showKata(slug)
  }

  function onDialogKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    const root = dialog.current
    if (!root) return
    const items = [...root.querySelectorAll<HTMLElement>('input, select, button, a[href]')]
      .filter(item => item.tabIndex >= 0 && !item.hasAttribute('disabled'))
    if (!items.length) return
    const index = items.indexOf(document.activeElement as HTMLElement)
    const next = event.shiftKey
      ? items[(index <= 0 ? items.length : index) - 1]
      : items[(index + 1) % items.length]
    event.preventDefault()
    next.focus()
  }

  const browse = <button ref={opener} type="button" className="browse" tabIndex={0} onClick={open}>
    Browse <span className="browse-count">{catalog.length} katas</span> ▾
  </button>
  const catalogDialog = <dialog ref={dialog} aria-label="Kata catalog" onClose={onClose} onKeyDown={onDialogKey}>
      <div className="filters">
        <input ref={search} type="search" placeholder="Find a kata by title or ID" aria-label="Search katas"
          value={query} onChange={event => setQuery(event.target.value)} />
        <select aria-label="Difficulty" value={level} onChange={event => setLevel(event.target.value)}>
          <option value="">All levels</option>
          {['easy', 'medium', 'hard', 'very-hard'].map(name => <option key={name} value={name}>{name}</option>)}
        </select>
        <button type="button" aria-label="Close catalog" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <ul className="choices">
        {matches.map(item => <li key={item.slug}>
          <a href={kataPath(item.slug)} tabIndex={0} aria-current={item.slug === kata.slug ? 'page' : undefined}
            onClick={event => {
              event.preventDefault()
              choose(item.slug)
            }}>
            <b>{item.id}</b>
            <span className="choice-title">{item.title}</span>
            <span className="sheet-marks">
              {(['js', 'py'] as const).map(lang => {
                const status = languageMark(item.id, lang)
                const when = status === 'solved' ? solvedWhen(solvedAt(item.id, lang)) : undefined
                return <small key={lang} data-sheet={lang} data-status={status}>
                  {sheetMark(lang, status)}
                  {when && <span className="solved-when">{when}</span>}
                </small>
              })}
            </span>
            <small>{item.difficulty}</small>
          </a>
        </li>)}
      </ul>
      {!matches.length && <p>No matches. Try another title or difficulty.</p>}
    </dialog>
  const trail = <nav className="course" aria-label="Kata navigation">
    <p className="position">{position}</p>
    <div className="pager">
      {previous && <a href={kataPath(previous.slug)} onClick={event => followKata(event, previous.slug)}>← Previous</a>}
      {next
        ? <a href={kataPath(next.slug)} onClick={event => followKata(event, next.slug)}>Next kata → {next.title}</a>
        : <p className="end">End of the course</p>}
    </div>
  </nav>
  return {browse, catalog: catalogDialog, trail}
}
