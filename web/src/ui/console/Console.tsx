import {useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent} from 'react'
import {consoleModel, pieces, type Piece} from './model'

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
  logs, cleared, active, hidden,
}: {
  logs: string[]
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
    {groups.map((group, index) => <section className="console-group" data-group={group.id} key={`${group.id}:${index}`}>
      <p className="console-label">{group.title}</p>
      {group.entries.map((entry, entryIndex) => <div className="console-line" data-channel={entry.channel} key={entryIndex}>
        <span className="console-meta">{entry.group} · {entry.channel}</span>
        {entry.level && <span className="console-level" data-level={entry.level}> {entry.level}</span>}
        {' '}
        <Body channel={entry.channel} text={entry.text} />
      </div>)}
    </section>)}
    {truncated && <p className="console-state">Truncated. {truncated}</p>}
  </div>
}
