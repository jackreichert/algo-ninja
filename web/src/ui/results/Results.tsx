import {LineLink} from '../editor/LineLink'
import {useEffect, useRef, useState, type KeyboardEvent} from 'react'
import {argumentsJson, sameJson} from '../../practice/examples/call'
import type {CaseCheck, Result} from '../../protocol'
import type {Language, Update} from '../../session'
import {Tray} from './Tray'
import './cases.css'
import type {ConsoleLine} from '../console/model'
import {Console} from '../console/Console'
import {failureParts, type PublishedCase} from './readout'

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

function Failure({error, line}: {error: string, line?: number}) {
  const parts = failureParts(error)
  return <>
    {parts.actual !== undefined && parts.expected !== undefined && <dl className="comparison">
      <dt>Actual</dt><dd>{parts.actual}</dd>
      <dt>Expected</dt><dd>{parts.expected}</dd>
    </dl>}
    <p className="diagnostic-label">Diagnostic <LineLink line={line} /></p>
    <pre className="diagnostic">{parts.diagnostic}</pre>
  </>
}

function Rows({rows, count, open}: {rows: Result[], count: number, open: (index: number) => void}) {
  return <>
    {rows.map(row => <div className="result" data-id={row.id} data-passed={String(row.passed)} key={row.id}>
      <span className={String(row.passed)}>{row.passed ? '✓ Pass' : '× Fail'}</span> {row.id}
      {row.checks?.filter(check => !check.passed && check.index < count).map(check =>
        <button className="case-link" key={check.index} onClick={() => open(check.index)}>
          View Case {check.index + 1} →
        </button>)}
      {!row.passed && (row.error ? <Failure line={row.line} error={row.error} /> : <p>This test failed without a diagnostic.</p>)}
    </div>)}
  </>
}

function Cases({visible, cases, names, argsText, exampleEnabled, onArgs, index, choose, checks, rows}: {
  visible: boolean
  index: number
  choose: (index: number) => void
  checks: Map<number, CaseCheck>
  rows?: Result[]
  cases: PublishedCase[]
  names: readonly string[]
  argsText: string
  exampleEnabled: boolean
  onArgs: (value: string) => void
}) {
  const strip = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = strip.current
    const active = bar?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!visible || !bar || !active) return
    const left = active.offsetLeft
    if (left < bar.scrollLeft || left + active.offsetWidth > bar.scrollLeft + bar.clientWidth) {
      bar.scrollLeft = left - (bar.clientWidth - active.offsetWidth) / 2
    }
    if (bar.parentElement) bar.parentElement.scrollTop = 0
  }, [visible, index, rows])
  const outcome = checks.get(index)
  if (!cases.length && !exampleEnabled) return <p>This prompt has no published examples.</p>
  const selected = cases[Math.min(index, cases.length - 1)] ?? {}
  const row = selected.testName ? rows?.find(item => item.id === selected.testName) : undefined
  const published = selected.input ? argumentsJson(selected.input, names) : null
  const unchanged = published !== null && sameJson(parsedJson(argsText), parsedJson(published))
  const showExpected = !exampleEnabled || unchanged || !!outcome
  return <>
    <div ref={strip} className="cases" role="group" aria-label="Test cases">
      {cases.map((_, number) => {
        const check = checks.get(number)
        const state = !check ? 'unchecked' : check.passed ? 'passed' : 'failed'
        return <button
          key={number}
          type="button"
          aria-pressed={number === Math.min(index, cases.length - 1)}
          data-outcome={state}
          aria-label={`Case ${number + 1}, ${state}`}
          onClick={() => choose(number)}>
          <span aria-hidden="true">{!check ? '○' : check.passed ? '✓' : '×'}</span> Case {number + 1}
        </button>
      })}
    </div>
    {selected.input && <LineLink line={outcome?.line} />}
    {selected.testName ? <div className="suite-check">
      <p>Check · {selected.testName.replace(/^test_/, '').replaceAll('_', ' ')}</p>
      {row?.error ? <Failure line={row.line} error={row.error} /> :
        <p className="note">{row ? row.passed ? 'Passed.' : 'This check failed.' : 'Use Run tests to check this scenario.'}</p>}
    </div> : <dl className="comparison">
      <dt>Input</dt><dd>{selected.input}</dd>
      {showExpected && selected.expected !== undefined && <><dt>Expected</dt><dd>{selected.expected}</dd></>}
      {outcome && <><dt>Actual</dt><dd>{outcome.actual === '' ? '""' : outcome.actual ?? 'No value returned. See Results.'}</dd></>}
    </dl>}
    {exampleEnabled && !selected.testName && !selected.prose && !unchanged &&
      <p className="note">Custom arguments. The result is observed, not graded.</p>}
    {exampleEnabled && !selected.testName && <label className="args-label">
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
    <p className="note">Each case counts once. Open circles are unchecked.</p>
  </>
}

export function Results({
  literals, lang, caseIds, index, setIndex, status, logs, onClear, argsText, onArgs, exampleEnabled, entryNames, resetKey,
}: {
  literals?: PublishedCase[]
  lang: Language
  caseIds: string[]
  index: number
  setIndex: (index: number) => void
  status: Update
  logs: ConsoleLine[]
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
  const cases: PublishedCase[] = caseIds.map((id, number) => {
    const item = literals?.[number]
    if (!item) return {testName: id}
    if (lang !== 'js' || !item.input || !entryNames.length) return item
    const args = argumentsJson(item.input, entryNames)
    if (!args) return item
    const expected = item.expected === 'True' || item.expected === 'False'
      ? item.expected.toLowerCase() : item.expected === 'None' ? 'null' : item.expected
    return {...item, input: `${entryNames[0]}(${args.slice(1, -1)})`, expected}
  })
  const checks = new Map<number, CaseCheck>()
  for (const row of status.rows ?? []) {
    for (const check of row.checks ?? []) {
      if (check.index < cases.length && checks.get(check.index)?.passed !== false) checks.set(check.index, {...check, line: row.line})
    }
  }

  function choose(number: number) {
    setIndex(number)
    const input = cases[number]?.input
    const next = input && argumentsJson(input, entryNames)
    if (next) onArgs(next)
  }

  function openCase(number: number) {
    choose(number)
    setTab('Test cases')
    tabRefs.current['Test cases']?.focus()
  }

  useEffect(() => {
    const failure = [...checks.values()].sort((a, b) => a.index - b.index).find(check => !check.passed)
    if (!failure) return
    // Preserve hand-edited inputs. Only replace a preset with another preset.
    const preset = cases.some(item => item.input && sameJson(parsedJson(argsText),
      parsedJson(argumentsJson(item.input, entryNames) ?? '')))
    if (preset) choose(failure.index)
    else setIndex(failure.index)
  }, [status.rows])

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
  if (status.rows?.length) resultBody = <Rows rows={status.rows} count={cases.length} open={openCase} />
  else if (pending) resultBody = <p>{pendingCopy(status)}</p>
  else if (status.mode === 'example' && status.phase === 'Example') {
    resultBody = <p>The call finished. Output is in the Console and is not graded.</p>
  } else if (status.phase === 'Ready') resultBody = <p>Run all {caseIds.length} tests. Results show up here.</p>

  return <Tray>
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
    {status.error && <pre className="run-error"><LineLink line={status.line} /> {status.error}</pre>}
    <div className="content">
      {/* Stay mounted so choosing a case is not reset by a console visit, and does not run. */}
      <div className="panel" hidden={tab !== 'Test cases'}>
        <Cases
          visible={tab === 'Test cases'}
          key={resetKey}
          cases={cases}
          index={index}
          checks={checks}
          rows={status.rows}
          choose={choose}
          names={entryNames}
          argsText={argsText}
          exampleEnabled={exampleEnabled}
          onArgs={onArgs} />
      </div>
      <div className="panel" hidden={tab !== 'Results'}>{resultBody}</div>
      <Console cases={cases} checks={checks} openCase={openCase} logs={logs} cleared={cleared} active={tab === 'Console'} hidden={tab !== 'Console'} />
    </div>
  </Tray>
}
