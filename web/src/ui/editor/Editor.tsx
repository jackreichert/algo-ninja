import {useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react'
import type {Language} from '../../session'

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
  const expandRef = useRef<HTMLButtonElement>(null)
  const languageRefs = useRef<Partial<Record<Language, HTMLButtonElement | null>>>({})
  const carets = useRef<Record<string, Caret>>({})
  const runRef = useRef<HTMLButtonElement>(null)
  const redoRef = useRef<HTMLButtonElement>(null)
  const redoDialog = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState(false)
  const action = busy ? 'Stop' : retry ? 'Retry' : 'Run tests'
  const mark = busy ? '■' : retry ? '↻' : '▶'

  function saveCaret() {
    const node = area.current
    if (!node) return
    carets.current[draftKey] = {start: node.selectionStart, end: node.selectionEnd, scroll: node.scrollTop}
  }

  // The value swap resets the caret. Put the saved position back before paint, then again
  // after browsers that clear scroll once the new value is committed.
  useLayoutEffect(() => { restoreCaret(area.current, carets.current[draftKey]) }, [draftKey])
  useEffect(() => { restoreCaret(area.current, carets.current[draftKey]) }, [draftKey])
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
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault()
      onRun()
      return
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
    <div className="file">{fileLabel} <span>Editable</span></div>
    <textarea
      ref={area}
      aria-label="Code editor"
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      value={text}
      onBlur={saveCaret}
      onKeyDown={onEditorKey}
      onChange={event => onText(event.target.value)} />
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
