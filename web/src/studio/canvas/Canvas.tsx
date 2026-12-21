import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react'
import {blankDraft, serializeDraft, type DraftExercise} from '../../../studio-core/model/draft.mjs'
import {useCourseBundle, type LoadedBundle} from '../course/bundles'
import {StressPanel} from '../course/StressPanel'
import {PracticePanel} from '../decision/PracticePanel'
import {scenarioReady} from '../decision/text'
import {Brief} from '../inspector/Brief'
import {ListEditor} from '../inspector/ListEditor'
import {OperationDialog} from '../inspector/OperationDialog'
import {Palette} from '../inspector/Palette'
import {Properties} from '../inspector/Properties'
import {gridPosition, operationsBetween, type Point} from './commands'
import {StudioSurface} from './Flow'
import {typeLabel} from './labels'
import {SaveBar} from '../drafts/SaveBar'
import {MermaidExport} from '../export/MermaidExport'
import {useDraftPersistence} from '../drafts/useDrafts'
import {ReviewPanel} from '../review/ReviewPanel'
import type {EvidenceMark} from '../review/session'
import {useStudio, type Selection} from './useStudio'

type Sheet = 'components' | 'brief' | 'editing'
type Place = {key: string, label: string, button: HTMLButtonElement}

function useNarrow() {
  const query = '(max-width: 720px)'
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const sync = () => setNarrow(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  return narrow
}

function statusLine(nodes: number, edges: number) {
  if (nodes === 0 && edges === 0) return 'Nothing on the canvas yet.'
  const components = nodes === 1 ? '1 component' : `${nodes} components`
  const connections = edges === 1 ? '1 connection' : `${edges} connections`
  return `${components}, ${connections}`
}

function fieldTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && (
    target.tagName === 'INPUT'
    || target.tagName === 'TEXTAREA'
    || target.tagName === 'SELECT'
    || target.isContentEditable
  )
}

function StudioCanvas({
  title,
  brief,
  slug,
  exercise,
  bundle,
  onClose,
}: {
  title: string
  brief: string
  slug: string
  exercise: DraftExercise
  bundle: LoadedBundle
  onClose: () => void
}) {
  const studio = useStudio(exercise)
  const drafts = useDraftPersistence(studio, exercise)
  const narrow = useNarrow()
  const [sheet, setSheet] = useState<Sheet | null>(null)
  const [placing, setPlacing] = useState<Place | null>(null)
  const [link, setLink] = useState<{from: string, to: string} | null>(null)
  const [mark, setMark] = useState<EvidenceMark | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const studioRef = useRef(studio)
  studioRef.current = studio
  const sheetRef = useRef(sheet)
  sheetRef.current = sheet
  const placingRef = useRef(placing)
  placingRef.current = placing
  const narrowRef = useRef(narrow)
  narrowRef.current = narrow

  useEffect(() => {
    if (!narrow) setSheet(null)
  }, [narrow])

  function closeSheet() {
    setSheet(null)
  }

  // Restore focus in the same commit as the sheet change. A delayed callback
  // could pull focus back after typing starts in the next field.
  useLayoutEffect(() => {
    if (sheet) {
      const heading = sheet === 'components' ? 'studio-components' : sheet === 'brief' ? 'studio-brief' : 'studio-editing'
      document.getElementById(heading)?.focus()
    } else if (opener.current) {
      opener.current.focus()
      opener.current = null
    }
  }, [sheet])

  function openSheet(next: Sheet, button: HTMLButtonElement) {
    opener.current = button
    setSheet(next)
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (document.querySelector('.studio-dialog, .library-panel')) return
      if (event.key === 'Escape') {
        if (narrowRef.current && sheetRef.current) {
          event.preventDefault()
          setSheet(null)
          return
        }
        const armed = placingRef.current
        if (!armed) return
        event.preventDefault()
        setPlacing(null)
        armed.button.focus()
        return
      }
      const target = event.target
      if (fieldTarget(target) || (target instanceof HTMLElement && (target.tagName === 'BUTTON' || target.tagName === 'A'))) return
      const meta = event.metaKey || event.ctrlKey
      if (meta && event.key.toLowerCase() === 'z') {
        event.preventDefault()
        if (event.shiftKey) studioRef.current.redo()
        else studioRef.current.undo()
        return
      }
      if (meta && event.key.toLowerCase() === 'y') {
        event.preventDefault()
        studioRef.current.redo()
        return
      }
      if (event.key !== 'Delete' && event.key !== 'Backspace') return
      const selection = studioRef.current.selection
      if (!selection) return
      event.preventDefault()
      if (selection.kind === 'node') studioRef.current.deleteNodes([selection.id])
      else if (selection.kind === 'edge') studioRef.current.deleteEdge(selection.id)
      else if (selection.kind === 'note') studioRef.current.deleteNote(selection.id)
      else studioRef.current.deleteGroup(selection.id)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  function armPlacement(key: string, label: string, button: HTMLButtonElement) {
    const returnTo = narrow ? opener.current ?? button : button
    if (narrow) closeSheet()
    setPlacing({key, label, button: returnTo})
  }

  function addAt(type: string, label: string, position: Point) {
    const ok = studio.addNode(type, label, position)
    if (!ok) return
    const button = placingRef.current?.button
    setPlacing(null)
    if (button) window.setTimeout(() => button.focus(), 0)
  }

  function chooseSelection(selection: Selection) {
    studio.select(selection)
  }

  const draft = studio.document
  const linkFrom = link ? draft.nodes.find(node => node.id === link.from) : undefined
  const linkTo = link ? draft.nodes.find(node => node.id === link.to) : undefined
  const linkOperations = linkFrom && linkTo ? operationsBetween(linkFrom.type, linkTo.type) : []
  const showLibrary = !narrow || sheet === 'components'
  const showBrief = !narrow || sheet === 'brief' || sheet === 'editing'
  const showEditing = !narrow || sheet === 'editing'
  const libraryOpen = narrow && sheet === 'components'
  const inspectorOpen = narrow && (sheet === 'brief' || sheet === 'editing')

  return <main className="studio" data-exercise={exercise.id}>
    <div className="studio-bar">
      <h1 tabIndex={-1}>{title}</h1>
      <nav aria-label="Design steps" className="studio-jumps">
        {['Practice', ...(bundle.rubric ? ['Review'] : []), ...(bundle.stress ? ['Stress test'] : []), 'Diagram text'].map(name =>
          <button key={name} type="button" onClick={() => {
            const section = document.querySelector<HTMLElement>(`main.studio section[aria-label="${name}"]`)
            if (section) {
              section.tabIndex = -1
              section.focus({preventScroll: true})
              section.scrollIntoView({block: 'start'})
            }
          }}>{name === 'Diagram text' ? 'Export' : name}</button>)}
      </nav>
      <button type="button" onClick={onClose}>Close design</button>
    </div>
    <div className="studio-sheet-bar">
      <button type="button" onClick={event => openSheet('components', event.currentTarget)}>Components</button>
      <button type="button" onClick={event => openSheet('brief', event.currentTarget)}>Brief</button>
      <button type="button" onClick={event => openSheet('editing', event.currentTarget)}>Editing</button>
    </div>
    <div className="studio-workspace">
      <aside
        className="studio-library"
        data-open={libraryOpen ? 'true' : 'false'}
        role={libraryOpen ? 'dialog' : undefined}
        aria-modal={libraryOpen ? true : undefined}
        aria-label={libraryOpen ? 'Components' : undefined}
      >
        {libraryOpen ? <button type="button" onClick={closeSheet}>Close components</button> : null}
        {showLibrary ? <Palette
          allowed={exercise.allowedTypes}
          onAdd={(key, label) => addAt(key, label, gridPosition(draft.nodes.length))}
          onArm={armPlacement}
        /> : null}
      </aside>
      <StudioSurface
        draft={draft}
        selection={studio.selection}
        placing={placing !== null}
        canUndo={studio.canUndo}
        canRedo={studio.canRedo}
        onUndo={studio.undo}
        onRedo={studio.redo}
        onPlace={position => {
          if (!placing) return
          addAt(placing.key, placing.label, position)
        }}
        onDropType={(key, position) => addAt(key, typeLabel(key), position)}
        onSelect={selection => studio.select(selection)}
        onPreview={studio.preview}
        onConnect={(from, to) => setLink({from, to})}
        onViewport={studio.rememberViewport}
        evidence={mark ? {nodes: mark.nodes, edges: mark.edges, label: mark.label} : null}
      />
      <aside
        className="studio-inspector"
        data-open={inspectorOpen ? 'true' : 'false'}
        role={inspectorOpen ? 'dialog' : undefined}
        aria-modal={inspectorOpen ? true : undefined}
        aria-label={sheet === 'brief' ? 'Brief' : sheet === 'editing' ? 'Editing' : undefined}
      >
        {sheet === 'brief' && narrow ? <button type="button" onClick={closeSheet}>Close brief</button> : null}
        {sheet === 'editing' && narrow ? <button type="button" onClick={closeSheet}>Close editing</button> : null}
        {!narrow && <nav className="inspector-jumps" aria-label="Inspector">
          {['Brief', 'Editing'].map(name =>
            <button key={name} type="button" onClick={event => {
              const nav = event.currentTarget.closest('nav')
              const inspector = nav?.closest('aside')
              const heading = inspector?.querySelector<HTMLElement>('#studio-' + name.toLowerCase())
              if (!nav || !inspector || !heading) return
              heading.focus({preventScroll: true})
              inspector.scrollTop += heading.getBoundingClientRect().top - nav.getBoundingClientRect().bottom - 12
            }}>{name}</button>)}
        </nav>}
        {showBrief ? <Brief source={brief} /> : null}
        {showEditing ? <>
          <ListEditor
            draft={draft}
            onSelect={chooseSelection}
            onConnect={studio.connect}
            onDeleteNode={id => studio.deleteNodes([id])}
            onDeleteEdge={studio.deleteEdge}
            onAddGroup={studio.addGroup}
            onDeleteGroup={studio.deleteGroup}
            onAddNote={studio.addNote}
            onDeleteNote={studio.deleteNote}
            evidenceNodes={mark?.nodes ?? []}
            evidenceEdges={mark?.edges ?? []}
            focusId={mark?.focusId ?? null}
          />
          <Properties
            draft={draft}
            selection={studio.selection}
            onUpdateNode={studio.updateNode}
            onMove={(id, position) => studio.preview([{id, position}], false)}
            onDeleteNode={id => studio.deleteNodes([id])}
            onUpdateEdge={studio.updateEdge}
            onDeleteEdge={studio.deleteEdge}
            onUpdateGroup={studio.updateGroup}
            onDeleteGroup={studio.deleteGroup}
            onUpdateNote={studio.updateNote}
            onDeleteNote={studio.deleteNote}
          />
          {narrow ? <Palette
            allowed={exercise.allowedTypes}
            onAdd={(key, label) => addAt(key, label, gridPosition(draft.nodes.length))}
            onArm={armPlacement}
          /> : null}
        </> : null}
      </aside>
    </div>
    {placing ? <p className="studio-place">Click the canvas to place {placing.label}. Escape cancels.</p> : null}
    <div className="studio-summary">
      <p className="studio-status" role="status">{statusLine(draft.nodes.length, draft.edges.length)}</p>
      <button type="button" onClick={() => {
        const title = document.querySelector<HTMLElement>('.studio-bar h1')
        title?.focus({preventScroll: true})
        title?.scrollIntoView({block: 'start'})
      }}>Back to canvas ↑</button>
    </div>
    <PracticePanel
      hasReference={bundle.hasReference}
      draft={draft}
      slug={slug}
      brief={brief}
      onAssumptions={lines => { studio.recordAssumptions(lines) }}
      onDecision={text => { studio.recordDecision(text) }}
      onNewAttempt={() => { studio.restore(blankDraft(exercise.id)) }}
    />
    {bundle.rubric != null && <ReviewPanel
      draft={draft}
      scenarioOpen={scenarioReady(draft.assumptions)}
      rubric={bundle.rubric}
      rubricVersion={bundle.rubricVersion}
      showCapacity={bundle.capacity}
      onHighlight={next => {
        setMark(next)
        if (next?.focusId) studio.select({kind: 'node', id: next.focusId}, true)
      }}
    />}
    {bundle.stress && <StressPanel data={bundle.stress} />}
    <SaveBar {...drafts} />
    <MermaidExport draft={draft} />
    {studio.error ? <p className="studio-alert" role="alert">{studio.error}</p> : null}
    <div className="studio-bytes">{serializeDraft(draft)}</div>
    {link ? <OperationDialog
      from={linkFrom?.label ?? link.from}
      to={linkTo?.label ?? link.to}
      operations={linkOperations}
      onChoose={operation => {
        studio.connect(link.from, operation, link.to)
        setLink(null)
      }}
      onCancel={() => setLink(null)}
    /> : null}
  </main>
}

export function Canvas({
  title,
  brief,
  slug,
  onClose,
}: {
  title: string
  brief: string
  slug: string
  onClose: () => void
}) {
  const loaded = useCourseBundle(slug)
  const exercise = useMemo(() => {
    if (loaded.status !== 'ready') return null
    return {
      id: loaded.exercise.id,
      allowedTypes: loaded.exercise.allowedTypes,
    }
  }, [loaded])
  if (loaded.status !== 'ready' || !exercise) {
    if (loaded.status === 'missing') {
      return <main className="studio"><h1>{title}</h1><p role="alert">This exercise is not available.</p></main>
    }
    return <main className="studio"><h1>{title}</h1><p>Loading the canvas.</p></main>
  }
  return <StudioCanvas
    title={title}
    brief={brief}
    slug={slug}
    exercise={exercise}
    bundle={loaded}
    onClose={onClose}
  />
}
