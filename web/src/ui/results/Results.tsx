import {useRef, useState, type KeyboardEvent} from 'react'
import {argumentsJson, sameJson} from '../../practice/examples/call'
import type {Result} from '../../protocol'
import type {Language, Update} from '../../session'
import {Console} from '../console/Console'
import {failureParts, publishedCases, type PublishedCase} from './readout'

const tabs = ['Test cases', 'Results', 'Console'] as const
type Panel = typeof tabs[number]

function step(index: number, key: string, count: number) {
  if (key === 'ArrowRight' || key === 'ArrowDown') return (index + 1) % count
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (index - 1 + count) % count
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  return undefined
}

function phaseDetail(status: Update) {
  if (status.phase === 'Running') return status.mode === 'example' ? 'Running one example.' : 'Running tests.'
  switch (status.phase) {
    case 'Starting Python': return 'Loading the Python runtime.'
    case 'Starting JavaScript': return 'Starting the JavaScript runner.'
    case 'Passed': return 'Every test passed.'
    case 'Failed': return 'A test failed.'
    case 'Timed out': return 'The run timed out.'
    case 'Stopped': return 'The run was cancelled.'
    case 'Startup error': return 'The runner did not start.'
    case 'Run error': return 'The draft stopped with an error.'
    case 'Startup timed out': return 'Startup timed out.'
    case 'Invalid test results': return 'The result did not match the suite.'
    case 'Example': return 'One call finished. This does not change progress.'
    case 'Example input': return 'Those arguments were not run.'
    default: return ''
  }
}

function summaryText(status: Update) {
  const passed = status.rows?.filter(row => row.passed).length
  return status.phase + (status.rows ? ` · ${passed}/${status.rows.length}` : '')
}

function tone(phase: string) {
  if (phase === 'Passed') return 'Passed'
  if (phase === 'Failed') return 'Failed'
  if (phase === 'Example input' || phase === 'Timed out' || phase.endsWith('error') || phase === 'Invalid test results') return 'error'
  return undefined
}

function parsedJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

function pendingCopy(status: Update) {
  if (status.phase === 'Starting Python') return 'Loading the Python runtime.'
  if (status.mode === 'example') return 'Running one example.'
  return 'Running tests.'
}

function Failure({error}: {error: string}) {
  const parts = failureParts(error)
  return <>
    {parts.actual !== undefined && parts.expected !== undefined && <dl className="comparison">
      <dt>Actual</dt><dd>{parts.actual}</dd>
      <dt>Expected</dt><dd>{parts.expected}</dd>
    </dl>}
    <p className="diagnostic-label">Diagnostic</p>
    <pre className="diagnostic">{parts.diagnostic}</pre>
  </>
}

function Rows({rows}: {rows: Result[]}) {
  return <>
    {rows.map(row => <div className="result" data-id={row.id} data-passed={String(row.passed)} key={row.id}>
      <span className={String(row.passed)}>{row.passed ? '✓ Pass' : '× Fail'}</span> {row.id}
      {!row.passed && (row.error ? <Failure error={row.error} /> : <p>This test failed without a diagnostic.</p>)}
    </div>)}
  </>
}

function Cases({cases, names, argsText, exampleEnabled, onArgs}: {
  cases: PublishedCase[]
  names: readonly string[]
  argsText: string
  exampleEnabled: boolean
  onArgs: (value: string) => void
}) {
  const [index, setIndex] = useState(0)
  if (!cases.length && !exampleEnabled) return <p>This prompt has no published examples.</p>
  const selected = cases[Math.min(index, cases.length - 1)] ?? {prose: true, input: undefined, expected: undefined}
  const published = selected.input ? argumentsJson(selected.input, names) : null
  const unchanged = published !== null && sameJson(parsedJson(argsText), parsedJson(published))
  const showExpected = !exampleEnabled || unchanged
  return <>
    <div className="cases" role="group" aria-label="Published examples">
      {cases.map((item, number) => <button
        key={number}
        type="button"
        aria-pressed={number === Math.min(index, cases.length - 1)}
        onClick={() => {
          setIndex(number)
          if (!item.input) return
          const json = argumentsJson(item.input, names)
          if (json !== null) onArgs(json)
        }}>Case {number + 1}</button>)}
    </div>
    {!cases.length ? <p>Enter arguments as a JSON array.</p> : selected.prose ? <p className="note">This example stays in the prompt. It is not a hidden test.</p> : <dl className="comparison">
      <dt>Input</dt><dd>{selected.input}</dd>
      {showExpected && selected.expected !== undefined && <><dt>Expected</dt><dd>{selected.expected}</dd></>}
    </dl>}
    {exampleEnabled && !selected.prose && !unchanged &&
      <p className="note">Custom arguments. The result is observed, not graded.</p>}
    {exampleEnabled && <label className="args-label">
      Arguments
      <textarea
        className="args"
        aria-label="Example arguments"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        value={argsText}
        onChange={event => onArgs(event.target.value)} />
    </label>}
    <p className="note">Published examples. They are not the full test list.</p>
  </>
}

export function Results({
  prompt, literals, lang, testCount, status, logs, onClear, argsText, onArgs, exampleEnabled, entryNames, resetKey,
}: {
  prompt: string
  literals?: PublishedCase[]
  lang: Language
  testCount: number
  status: Update
  logs: string[]
  onClear: () => void
  argsText: string
  onArgs: (value: string) => void
  exampleEnabled: boolean
  entryNames: readonly string[]
  resetKey: string
}) {
  const [tab, setTab] = useState<Panel>('Test cases')
  const [seen, setSeen] = useState(0)
  const [cleared, setCleared] = useState(false)
  const [watch, setWatch] = useState({key: resetKey, starting: false})
  const tabRefs = useRef<Partial<Record<Panel, HTMLButtonElement | null>>>({})
  const cases = publishedCases(prompt, lang, literals)
  const pending = status.phase === 'Running' || status.phase.startsWith('Starting')
  const detail = phaseDetail(status)
  const starting = status.phase.startsWith('Starting')
  if (watch.key !== resetKey || (starting && !watch.starting)) {
    setWatch({key: resetKey, starting})
    if (cleared) setCleared(false)
  } else if (watch.starting !== starting) {
    setWatch({key: resetKey, starting})
  }
  if (tab === 'Console' && seen !== logs.length) setSeen(logs.length)
  else if (logs.length < seen) setSeen(logs.length)
  const unread = tab === 'Console' ? 0 : Math.max(0, logs.length - seen)

  function clearLogs() {
    setCleared(true)
    onClear()
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const next = step(index, event.key, tabs.length)
    if (next === undefined) return
    event.preventDefault()
    const name = tabs[next]
    setTab(name)
    tabRefs.current[name]?.focus()
  }

  let resultBody = <p>No result rows for this run.</p>
  if (status.rows?.length) resultBody = <Rows rows={status.rows} />
  else if (pending) resultBody = <p>{pendingCopy(status)}</p>
  else if (status.mode === 'example' && status.phase === 'Example') {
    resultBody = <p>The call finished. Output is in the Console and is not graded.</p>
  } else if (status.phase === 'Ready') resultBody = <p>Run all {testCount} tests. Results show up here.</p>

  return <div className="tray">
    <nav aria-label="Editor panels">
      {tabs.map((name, index) => <button
        key={name}
        type="button"
        ref={node => { tabRefs.current[name] = node }}
        aria-pressed={name === tab}
        tabIndex={name === tab ? 0 : -1}
        onKeyDown={event => onTabKey(event, index)}
        onClick={() => setTab(name)}>{name}{name === 'Console' && unread > 0 ? <span className="unread" aria-hidden="true">{` (${unread})`}</span> : null}</button>)}
      {tab === 'Console' && <button type="button" className="switch" tabIndex={0} onClick={clearLogs}>Clear</button>}
    </nav>
    <div className="summary">
      <b role="status" aria-atomic="true" data-phase={status.phase} className={tone(status.phase)}>{summaryText(status)}</b>
      {detail && <small className="detail">{detail}</small>}
      {status.startup !== undefined && <small>{status.startup.toFixed(0)} ms startup · {status.elapsed?.toFixed(0)} ms run</small>}
    </div>
    {status.error && <pre className="run-error">{status.error}</pre>}
    <div className="content">
      {/* Stay mounted so choosing a case is not reset by a console visit, and does not run. */}
      <div className="panel" hidden={tab !== 'Test cases'}>
        <Cases
          key={resetKey}
          cases={cases}
          names={entryNames}
          argsText={argsText}
          exampleEnabled={exampleEnabled}
          onArgs={onArgs} />
      </div>
      <div className="panel" hidden={tab !== 'Results'}>{resultBody}</div>
      <Console logs={logs} cleared={cleared} active={tab === 'Console'} hidden={tab !== 'Console'} />
    </div>
  </div>
}
