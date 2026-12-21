import {LineLink} from '../editor/LineLink'
import {useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent} from 'react'
import type {CaseCheck} from '../../protocol'
import type {PublishedCase} from '../results/readout'
import {consoleModel, pieces, type Piece, type ConsoleLine} from './model'

const kindLabel: Record<Exclude<Piece['type'], 'text'>, string> = {
  array: 'Array',
  object: 'Object',
  table: 'Table',
}

function Snapshot({kind, text}: {kind: keyof typeof kindLabel, text: string}) {
  const [open, setOpen] = useState(false)
  const name = kindLabel[kind]
  function toggle() {
    setOpen(value => !value)
  }
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return
    event.preventDefault()
    toggle()
  }
  function onClick(event: MouseEvent<HTMLButtonElement>) {
    // Enter and Space already toggled on keydown. detail 0 is that synthesized click.
    if (event.detail === 0) return
    toggle()
  }
  return <span className="snapshot">
    <button type="button" aria-expanded={open} onClick={onClick} onKeyDown={onKeyDown}>
      {open ? 'Collapse' : 'Expand'} {name}
    </button>
    {open && <span className="console-text">{text}</span>}
  </span>
}

function Body({channel, text}: {channel: string, text: string}) {
  return <>
    {pieces(channel, text).map((part, index) => part.type === 'text'
      ? <span className="console-text" key={index}>{part.text}</span>
      : <Snapshot key={index} kind={part.type} text={part.text} />)}
  </>
}

export function Console({
  logs, cleared, active, hidden, cases, checks, openCase,
}: {
  logs: ConsoleLine[]
  cases: PublishedCase[]
  checks: Map<number, CaseCheck>
  openCase: (index: number) => void
  cleared: boolean
  active: boolean
  hidden: boolean
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const stick = useRef(true)
  const {groups, truncated} = consoleModel(logs)
  const empty = groups.length === 0 && !truncated

  function onScroll() {
    const node = scroller.current
    if (!node || !active) return
    stick.current = node.scrollHeight - node.scrollTop - node.clientHeight <= 4
  }

  useLayoutEffect(() => {
    if (!active) return
    const node = scroller.current
    if (!node) return
    if (logs.length === 0) stick.current = true
    if (!stick.current) return
    node.scrollTop = node.scrollHeight
  }, [logs, active])

  return <div
    className="console panel"
    hidden={hidden}
    ref={scroller}
    onScroll={onScroll}
    role="region"
    aria-label="Console output"
    aria-live="off">
    {empty && <p className="console-state">{cleared ? 'Console cleared.' : 'No output yet.'}</p>}
    {groups.map((group, index) => {
      const number = group.caseIndex
      const item = number === undefined ? undefined : cases[number]
      const check = number === undefined ? undefined : checks.get(number)
      return <section className="console-group" data-group={group.id} key={`${group.id}:${index}`}>
        <p className="console-label">
          {item && number !== undefined && <button type="button" className="console-case"
            data-passed={check?.passed} onClick={() => openCase(number)}>
            Case {number + 1}{check ? check.passed ? ' · Pass' : ' · Fail' : ''}
          </button>}
          <LineLink line={check?.line} /> {group.title}
        </p>
        {item?.input && check && !check.passed && <div className="console-comparison">
          <div>{item.input}</div>
          <div>Expected {item.expected} · Actual {check.actual === '' ? '""' : check.actual ?? 'No value returned'}</div>
        </div>}
        {group.entries.map((entry, entryIndex) => <div className="console-line" data-channel={entry.channel} key={entryIndex}>
          {entry.channel !== 'error' && <span className="console-meta">{entry.group} · {entry.channel} </span>}
          {entry.level && !entry.text.startsWith(entry.level + ':') &&
            <span className="console-level" data-level={entry.level}>{entry.level} </span>}
          <Body channel={entry.channel} text={entry.text} />
        </div>)}
      </section>
    })}
    {truncated && <p className="console-state">Truncated. {truncated}</p>}
  </div>
}
