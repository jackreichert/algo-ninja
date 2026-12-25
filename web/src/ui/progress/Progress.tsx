import {useEffect, useRef} from 'react'
import {accomplishments} from '../../practice/accomplishments'
import type {Language, LanguageMark} from '../../practice/progress'
import catalog from '../../generated.json'
import {publicAsset} from '../public-assets'
import {followKata, kataPath} from '../../route'
import {sheetMark, solvedWhen} from '../sheet-mark'
import './progress.css'

export type Filters = {
  query: string
  language: 'either' | Language
  status: 'all' | 'solved' | 'open'
}

export default function Progress({filters, onFilter, mark, unsaved, onPick}: {
  filters: Filters
  onFilter: (filters: Filters) => void
  mark: (id: string, lang: Language) => LanguageMark | undefined
  unsaved: boolean
  onPick: (slug: string) => void
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus({preventScroll: true}) }, [])
  const {rows, totals} = accomplishments(catalog, mark)
  const {language, status, query} = filters
  const needle = query.trim().toLowerCase()
  const visible = rows.filter(row => {
    const solved = language === 'either'
      ? row.js === 'solved' || row.py === 'solved'
      : row[language] === 'solved'
    return (status === 'all' || solved === (status === 'solved')) &&
      [row.id, row.slug, row.title].some(value => value.toLowerCase().includes(needle))
  })
  const first = rows[0]
  return <main className="progress-view">
    <div className="progress-banner">
      <img src={publicAsset('art/mountains.svg')} alt="" />
      <h1 ref={heading} tabIndex={-1}>Your progress</h1>
      <p>Saved in this browser on this site. CLI progress is separate.</p>
    </div>
    <dl className="progress-stats">
      {([['either', 'Katas solved'], ['js', 'JavaScript'], ['py', 'Python'], ['both', 'Both languages']] as const)
        .map(([key, label]) => <div key={key}>
          <dt>{label}</dt>
          <dd>{totals[key]}{key === 'either' && <small> / {totals.total}</small>}</dd>
          <progress aria-hidden="true" max={totals.total || 1} value={totals[key]} />
        </div>)}
    </dl>
    {unsaved && <p role="alert">Changes are unsaved. Download a backup from the bottom of this page.</p>}
    {!totals.either && first && !needle && status === 'all' &&
      <p className="progress-start">Pass all tests on a worksheet to record a solve.{' '}
        <a href={kataPath(first.slug)} onClick={event => { onPick(first.slug); followKata(event, first.slug) }}>Try {first.title} →</a></p>}
    <div className="progress-tools">
      <input aria-label="Search progress" type="search" placeholder="Find a kata by title or ID" value={query}
        onChange={event => onFilter({...filters, query: event.target.value})} />
      <select aria-label="Filter language" value={language}
        onChange={event => onFilter({...filters, language: event.target.value as Filters['language']})}>
        <option value="either">Either language</option>
        <option value="js">JavaScript</option>
        <option value="py">Python</option>
      </select>
      <div role="group" aria-label="Completion">
        {(['all', 'solved', 'open'] as const).map(value =>
          <button key={value} type="button" aria-pressed={status === value}
            onClick={() => onFilter({...filters, status: value})}>{value === 'all' ? 'All' : value === 'solved' ? 'Solved' : 'Open'}</button>)}
      </div>
    </div>
    <p role="status">{visible.length} {visible.length === 1 ? 'kata' : 'katas'} shown</p>
    {visible.length ? <ul className="progress-list">
      {visible.map(row => <li key={row.id}>
        <a href={kataPath(row.slug)} onClick={event => { onPick(row.slug); followKata(event, row.slug) }}>
          <span className="progress-id">{row.id}</span>
          <span className="progress-name">{row.title}<small>{row.difficulty.replace('-', ' ')} · {row.minutes} min</small></span>
          {(['js', 'py'] as const).map(lang => {
            const when = row[lang] === 'solved' ? solvedWhen(mark(row.id, lang)?.solvedAt) : undefined
            return <span key={lang} data-mark={row[lang]}>
              {sheetMark(lang, row[lang])}
              {when && <span className="solved-when">{when}</span>}
            </span>
          })}
          <span aria-hidden="true">→</span>
        </a>
      </li>)}
    </ul> : <p>No matching katas. <button type="button"
      onClick={() => onFilter({query: '', language: 'either', status: 'all'})}>Clear filters</button></p>}
  </main>
}
