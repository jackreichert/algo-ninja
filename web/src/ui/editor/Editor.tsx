import {useEffect, useMemo, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react'
import type {Language} from '../../session'

import {edit, highlight, widths, historyFor, moveHistory, record, type Edit} from './editing'
import './editor.css'

const languages = ['js', 'py'] as const
const languageName: Record<Language, string> = {js: 'JavaScript', py: 'Python'}

type Caret = {start: number, end: number, scroll: number}

function restoreCaret(node: HTMLTextAreaElement | null, saved: Caret | undefined) {
  if (!node || !saved) return
  const end = node.value.length
  node.selectionStart = Math.min(saved.start, end)
  node.selectionEnd = Math.min(saved.end, end)
  node.scrollTop = saved.scroll
}

function holdRunButton(button: HTMLButtonElement | null) {
  if (!button || document.querySelector('dialog[open]')) return
  if (document.activeElement === button && document.hasFocus()) return
  if (document.hasFocus() && document.activeElement !== document.body) return
  window.focus()
  button.focus()
}

function step(index: number, key: string, count: number) {
  if (key === 'ArrowRight' || key === 'ArrowDown') return (index + 1) % count
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (index - 1 + count) % count
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  return undefined
}

export function Editor({
  lang, draftKey, pageKey, fileLabel, text, busy, retry, notice, demoLabel, onDemo,
  onLanguage, onText, onRun, onStop, onLeave, onRedo, redoNote, phase,
  exampleEnabled, exampleReason, onExample, children,
}: {
  lang: Language
  draftKey: string
  pageKey: string
  fileLabel: string
  text: string
  busy: boolean
  retry: boolean
  notice: string
  demoLabel?: string
  onDemo?: () => void
  onLanguage: (lang: Language) => void
  onText: (value: string) => void
  onRun: () => void
  onStop: () => void
  onLeave: () => void
  onRedo?: () => void
  redoNote?: string
  phase: string
  exampleEnabled: boolean
  exampleReason?: string
  onExample: () => void
  children: ReactNode
}) {
  const area = useRef<HTMLTextAreaElement>(null)
  const history = useRef<ReturnType<typeof historyFor> | null>(null)
  const sheet = useRef(draftKey)
  // Reset when changing worksheets or restoring a stub. Never undo across drafts.
  useLayoutEffect(() => {
    if (sheet.current !== draftKey || history.current?.doc.toString() !== text) {
      history.current = historyFor(text)
      sheet.current = draftKey
    }
  }, [text, draftKey])

  function change(next: Edit, separate: boolean) {
    const node = area.current
    if (!node || !history.current) return
    if (separate) history.current = history.current.update({
      selection: {anchor: node.selectionStart, head: node.selectionEnd},
    }).state
    history.current = record(history.current, next, separate)
    if (next.text !== text) onText(next.text)
    if (separate) showSelection(node, next)
  }

  function showSelection(node: HTMLTextAreaElement, next: Edit) {
    if (node.value !== next.text) node.value = next.text
    node.setSelectionRange(next.start, next.end)
    const lines = next.text.slice(0, next.end).split('\n')
    const style = getComputedStyle(node)
    const lineHeight = parseFloat(style.lineHeight)
    const bottom = lines.length * lineHeight + parseFloat(style.paddingTop)
    if (bottom > node.scrollTop + node.clientHeight) node.scrollTop = bottom - node.clientHeight + 6
    else if (bottom - lineHeight < node.scrollTop) node.scrollTop = Math.max(0, bottom - 2 * lineHeight)
    if (lines[lines.length - 1].trim() === '') node.scrollLeft = 0
  }

  function travel(forward: boolean) {
    const node = area.current
    if (!node || !history.current) return
    const next = moveHistory(history.current, forward)
    if (next === history.current) return
    history.current = next
    const value = next.doc.toString()
    onText(value)
    showSelection(node, {text: value, start: next.selection.main.from, end: next.selection.main.to})
  }

  const mirror = useRef<HTMLPreElement>(null)
  const numbers = useRef<HTMLPreElement>(null)
  const tokens = useMemo(() => highlight(text, lang), [text, lang])
  const [formatNote, setFormatNote] = useState('')
  const formatTimer = useRef<number | undefined>(undefined)
  const formatter = useRef<Worker | null>(null)
  const [tabMoves, setTabMoves] = useState(false)
  const expandRef = useRef<HTMLButtonElement>(null)
  const languageRefs = useRef<Partial<Record<Language, HTMLButtonElement | null>>>({})
  const carets = useRef<Record<string, Caret>>({})
  const runRef = useRef<HTMLButtonElement>(null)
  const redoRef = useRef<HTMLButtonElement>(null)
  const redoDialog = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState(false)
  const action = busy ? 'Stop' : retry ? 'Retry' : 'Run tests'
  const mark = busy ? '■' : retry ? '↻' : '▶'

  function syncScroll() {
    const node = area.current
    if (!node || !numbers.current || !mirror.current) return
    mirror.current.scrollTop = numbers.current.scrollTop = node.scrollTop
    mirror.current.scrollLeft = node.scrollLeft
  }
  useLayoutEffect(syncScroll, [text, draftKey, expanded])
  useLayoutEffect(() => {
    setFormatNote('')
    return () => {
      window.clearTimeout(formatTimer.current)
      formatter.current?.terminate()
      formatter.current = null
    }
  }, [text, draftKey, pageKey, busy])

  function formatSheet() {
    if (formatter.current || busy || !text.trim()) return
    const node = area.current
    if (!node) return
    const unavailable = 'Formatter unavailable. Your code is unchanged.'
    try {
      const worker = new Worker(new URL('./formatter.worker.ts', import.meta.url), {type: 'module'})
      formatter.current = worker
      setFormatNote('Formatting…')
      formatTimer.current = window.setTimeout(() => finish(unavailable), 20000)
      function finish(message: string) {
        if (formatter.current !== worker) return false
        window.clearTimeout(formatTimer.current)
        worker.terminate()
        formatter.current = null
        setFormatNote(message)
        return true
      }
      worker.onerror = () => finish(unavailable)
      worker.onmessage = ({data}) => {
        if (!finish(data.error ?? '') || data.error || node.value !== text) return
        if (data.text === text) { setFormatNote('Already formatted.'); return }
        const caret = Math.min(node.selectionStart, data.text.length)
        node.focus({preventScroll: true})
        change({text: data.text, start: caret, end: caret}, true)
      }
      worker.postMessage({lang, text})
    } catch {
      window.clearTimeout(formatTimer.current)
      formatter.current?.terminate()
      formatter.current = null
      setFormatNote(unavailable)
    }
  }

  function saveCaret() {
    const node = area.current
    if (!node) return
    carets.current[draftKey] = {start: node.selectionStart, end: node.selectionEnd, scroll: node.scrollTop}
  }

  // The value swap resets the caret. Put the saved position back before paint, then again
  // after browsers that clear scroll once the new value is committed.
  useLayoutEffect(() => { restoreCaret(area.current, carets.current[draftKey]) }, [draftKey])
  useEffect(() => { restoreCaret(area.current, carets.current[draftKey]); syncScroll() }, [draftKey])
  useEffect(() => { setExpanded(false) }, [pageKey])
  // WebKit can leave activeElement on body after the runner frame is removed, even when
  // document.hasFocus() is still true. Playwright then reports the run button inactive.
  // Restore it only in that case. Leave focus alone when another control already has it.
  useEffect(() => {
    if (phase === 'Ready' || phase === 'Running' || phase.startsWith('Starting')) return
    holdRunButton(runRef.current)
  }, [phase])

  function onPrimary() {
    const button = runRef.current
    if (busy) onStop()
    else onRun()
    queueMicrotask(() => holdRunButton(button))
  }

  function selectLanguage(next: Language) {
    if (next === lang) {
      languageRefs.current[next]?.focus()
      return
    }
    saveCaret()
    onLanguage(next)
    languageRefs.current[next]?.focus()
  }

  function onLanguageKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const next = step(index, event.key, languages.length)
    if (next === undefined) return
    event.preventDefault()
    selectLanguage(languages[next])
  }

  function leaveExpanded() {
    setExpanded(false)
    expandRef.current?.focus()
  }

  function onEditorKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing) return
    if ((event.ctrlKey || event.metaKey) && !event.altKey && ['z', 'y'].includes(event.key.toLowerCase())) {
      event.preventDefault()
      travel(event.shiftKey || event.key.toLowerCase() === 'y')
      return
    }
    if (event.ctrlKey && event.key.toLowerCase() === 'm') {
      event.preventDefault()
      setTabMoves(value => !value)
      return
    }
    if (event.altKey && event.shiftKey && event.code === "KeyF") {
      event.preventDefault()
      formatSheet()
      return
    }
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault()
      onRun()
      return
    }
    if (event.key === 'Tab' && tabMoves) return
    if (!event.metaKey && !event.ctrlKey && !event.altKey &&
        ['Tab', 'Enter', 'Backspace', '(', '[', '{', ')', ']', '}'].includes(event.key)) {
      const node = event.currentTarget
      const next = edit(lang, node.value, node.selectionStart, node.selectionEnd, event.key, event.shiftKey)
      if (next) {
        event.preventDefault()
        change(next, true)
        return
      }
    }
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    if (expanded) {
      leaveExpanded()
      return
    }
    onLeave()
  }

  useEffect(() => {
    if (!expanded) return
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return
      event.preventDefault()
      setExpanded(false)
      expandRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [expanded])

  return <div className="desk" data-expanded={expanded ? 'true' : 'false'}>
    {/* Buttons, not tab roles: UI-002 and the runner proofs address these by button name. */}
    <nav aria-label="Language">
      {languages.map((item, index) => <button
        key={item}
        type="button"
        ref={node => { languageRefs.current[item] = node }}
        aria-pressed={item === lang}
        tabIndex={item === lang ? 0 : -1}
        onKeyDown={event => onLanguageKey(event, index)}
        onClick={() => selectLanguage(item)}>
        <b className={item}>{item.toUpperCase()}</b>{languageName[item]}
      </button>)}
      <div className="nav-tools">
        {demoLabel && onDemo && <button type="button" className="switch" onClick={() => { saveCaret(); onDemo() }}>{demoLabel}</button>}
        <button
          ref={expandRef}
          type="button"
          className="switch"
          aria-expanded={expanded}
          aria-label={expanded ? 'Exit expanded editor' : 'Expand editor'}
          onClick={() => setExpanded(value => !value)}>{expanded ? 'Exit' : 'Expand'}</button>
      </div>
    </nav>
    <div className="file">{fileLabel}
      <span className="editor-help" id="editor-help">{tabMoves ? 'Tab moves focus' : widths[lang] + ' spaces'} · Ctrl+M toggles Tab · Esc exits</span>
      <button type="button" className="format" title="Format code (Alt+Shift+F)"
        disabled={busy || !text.trim() || formatNote === 'Formatting…'} onClick={formatSheet}>Format</button>
    </div>
    {formatNote && <p className="format-note" aria-live="polite">{formatNote}</p>}
    <div className="source" data-lang={lang}>
      <pre ref={numbers} aria-hidden="true" className="numbers">{text.split('\n').map((_,i) => i+1).join('\n')}</pre>
      <pre ref={mirror} aria-hidden="true" className="syntax">{tokens.map(token =>
        <span key={token.start} className={token.style}>{token.text}</span>)}{'\n'}</pre>
      <textarea
        wrap="off"
        aria-describedby="editor-help"
        onScroll={syncScroll}
        aria-keyshortcuts="Control+M Alt+Shift+F Control+Enter Meta+Enter Escape"
        ref={area}
        aria-label="Code editor"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        value={text}
        onBlur={saveCaret}
        onKeyDown={onEditorKey}
        onChange={event => {
          const {value, selectionStart, selectionEnd} = event.currentTarget
          change({text: value, start: selectionStart, end: selectionEnd}, false)
        }} />
    </div>
    <div className="actions">
      <span>
        {notice}
        {redoNote ? <strong className="redo-note" role="alert">{redoNote}</strong> : null}
        {!exampleEnabled && exampleReason ? <span className="example-note">{exampleReason}</span> : null}
      </span>
      <div className="action-buttons">
        <button
          ref={redoRef}
          type="button"
          className="redo"
          onClick={() => { if (onRedo) redoDialog.current?.showModal() }}
          disabled={!onRedo}>Redo</button>
        <button
          type="button"
          className="example"
          tabIndex={0}
          disabled={!exampleEnabled || busy}
          title={exampleEnabled ? 'Run one example. This does not grade it or change progress.' : exampleReason}
          onClick={() => { if (exampleEnabled && !busy) onExample() }}>Run example</button>
        <button ref={runRef} type="button" className="run" tabIndex={0} onClick={onPrimary}>{mark}  {action}</button>
      </div>
    </div>
    {children}
    <dialog
      ref={redoDialog}
      className="confirm"
      aria-labelledby="redo-title"
      onClose={() => redoRef.current?.focus()}>
      <h2 id="redo-title">Redo this sheet</h2>
      <p>The current sheet will be archived and the stub restored.</p>
      <div className="confirm-actions">
        <button type="button" onClick={() => window.setTimeout(() => redoDialog.current?.close(), 0)}>Cancel</button>
        <button type="button" onClick={() => {
          onRedo?.()
          // Close after the click so it cannot land on the control underneath.
          window.setTimeout(() => redoDialog.current?.close(), 0)
        }}>Archive and restore</button>
      </div>
    </dialog>
  </div>
}
