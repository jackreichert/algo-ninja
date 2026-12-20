import {useEffect, useRef, useState, type ChangeEvent} from 'react'
import {blankDraft, serializeDraft, type DraftExercise, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {LIMITS} from '../../../studio-core/schemas/limits.mjs'
import type {StudioApi} from '../canvas/useStudio'
import {browserFactory, openStudioDatabase} from '../storage/database'
import {downloadJson} from './download'
import {
  currentRubricVersion,
  DraftSession,
  saveLabel,
  saveState,
  type KeptRecord,
  type SaveFailure,
  type SavePhase,
} from './session'

export type DraftBar = {
  label: string
  state: SavePhase | 'unsaved'
  alert: string
  rubricNote: string
  kept: KeptRecord[]
  canRetry: boolean
  hasNewer: boolean
  hasStoredBackup: boolean
  onDownload: () => void
  onDownloadKept: (id: string) => void
  onDownloadNewer: () => void
  onDownloadStored: () => void
  onRetry: () => void
  onImport: (event: ChangeEvent<HTMLInputElement>) => void
}

function documentText(document: StudioDraft): string {
  return serializeDraft(document)
}

function alerts(session: DraftSession): {alert: string, rubricNote: string} {
  if (session.phase === 'saving') return {alert: '', rubricNote: session.rubricNote}
  if (session.importNote) return {alert: session.importNote, rubricNote: ''}
  if (session.failure === 'conflict') {
    return {alert: 'A newer revision is already saved. This copy was kept.', rubricNote: session.rubricNote}
  }
  if (session.unreadable && session.failure === 'blocked') {
    return {alert: 'The stored design could not be read. It was left in place.', rubricNote: ''}
  }
  if (session.failure) {
    return {alert: 'This design is still here. Download it or try saving again.', rubricNote: session.rubricNote}
  }
  return {alert: '', rubricNote: session.rubricNote}
}

function viewOf(session: DraftSession | null): Omit<DraftBar, 'onDownload' | 'onDownloadKept' | 'onDownloadNewer' | 'onDownloadStored' | 'onRetry' | 'onImport'> {
  if (!session) {
    return {
      label: '',
      state: 'idle',
      alert: '',
      rubricNote: '',
      kept: [],
      canRetry: false,
      hasNewer: false,
      hasStoredBackup: false,
    }
  }
  const text = alerts(session)
  const failure: SaveFailure | null = session.failure
  const phase: SavePhase = session.phase
  return {
    label: saveLabel(phase, failure),
    state: saveState(phase, failure),
    alert: text.alert,
    rubricNote: text.rubricNote,
    kept: session.kept,
    canRetry: failure === 'quota' || failure === 'blocked' || failure === 'failed',
    hasNewer: failure === 'conflict' && session.newer !== null,
    hasStoredBackup: session.unreadable && session.storedRaw !== '',
  }
}

export function useDraftPersistence(studio: StudioApi, exercise: DraftExercise): DraftBar {
  const studioRef = useRef(studio)
  studioRef.current = studio
  const sessionRef = useRef<DraftSession | null>(null)
  const ready = useRef(false)
  const hydrated = useRef(false)
  const pendingImport = useRef<string | null>(null)
  const [view, setView] = useState(() => viewOf(null))

  function publish() {
    setView(viewOf(sessionRef.current))
  }

  useEffect(() => {
    let live = true
    const connect = () => openStudioDatabase(browserFactory())
    DraftSession.open(connect, exercise, currentRubricVersion()).then(async session => {
      if (!live) {
        session.close()
        return
      }
      sessionRef.current = session
      session.watch(() => {
        if (live) publish()
      })
      const waiting = pendingImport.current
      pendingImport.current = null
      const current = studioRef.current.document
      const edited = serializeDraft(current) !== serializeDraft(blankDraft(exercise.id))
      ready.current = true
      try {
        if (waiting) await applyImport(session, waiting)
        else if (edited) await session.settle(current)
        else if (session.recordExists) studioRef.current.restore(session.memory)
      } finally {
        hydrated.current = true
        if (live) publish()
      }
    }, () => {
      if (live) publish()
    })
    return () => {
      live = false
      ready.current = false
      hydrated.current = false
      sessionRef.current?.close()
      sessionRef.current = null
    }
  }, [exercise])

  useEffect(() => {
    const session = sessionRef.current
    if (!ready.current || !hydrated.current || !session || !studio.settled) return
    let live = true
    session.settle(studio.document).then(() => {
      if (live) publish()
    })
    return () => {
      live = false
    }
  }, [studio.document, studio.settled])

  function fileName(suffix: string) {
    return `${exercise.id}-draft${suffix}.json`
  }

  function applyImport(session: DraftSession, text: string) {
    let result: ReturnType<DraftSession['importText']>
    try {
      result = session.importText(text, () => window.confirm('Replace the design on this canvas?'))
    } catch {
      session.importNote = 'That backup was not used.'
      publish()
      return undefined
    }
    if (result.outcome !== 'replaced') {
      publish()
      return undefined
    }
    if (!studioRef.current.restore(result.document)) {
      session.cancelImport()
      publish()
      return undefined
    }
    return session.settle(result.document).then(publish)
  }

  return {
    ...view,
    onDownload() {
      const session = sessionRef.current
      if (!session) return
      downloadJson(fileName(''), session.exportText())
    },
    onDownloadKept(id: string) {
      const item = sessionRef.current?.kept.find(kept => kept.id === id)
      if (!item) return
      downloadJson(fileName(`-${item.kind}`), documentText(item.document))
    },
    onDownloadNewer() {
      const newer = sessionRef.current?.newer
      if (!newer) return
      downloadJson(fileName('-saved'), documentText(newer.document))
    },
    onDownloadStored() {
      const raw = sessionRef.current?.storedRaw
      if (!raw) return
      downloadJson(fileName('-stored'), raw)
    },
    onRetry() {
      const session = sessionRef.current
      if (!session) return
      void session.retry().then(publish)
    },
    onImport(event: ChangeEvent<HTMLInputElement>) {
      const input = event.target
      const file = input.files?.[0]
      input.value = ''
      if (!file) return
      if (file.size > LIMITS.maxImportBytes) {
        const session = sessionRef.current
        if (!session) return
        session.importNote = 'That backup was not used.'
        publish()
        return
      }
      void file.text().then(text => {
        const session = sessionRef.current
        if (!session) {
          pendingImport.current = text
          return
        }
        return applyImport(session, text)
      }, () => {
        const session = sessionRef.current
        if (!session) return
        session.importNote = 'That backup was not used.'
        publish()
      })
    },
  }
}
