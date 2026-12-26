import type {Filters} from './ui/progress/Progress'
import {progress, systemDesign} from './features'
import type {ConsoleLine} from './ui/console/model'
import {LanguagePicker, preferredLanguage} from './ui/shell/LanguagePicker'
import {lazy, Suspense, useEffect, useRef, useState, type ChangeEvent} from 'react'
import {createRoot} from 'react-dom/client'
import catalog from './generated.json'
import {MAX_BACKUP_CHARS} from './practice/backup'
import {exampleBlock, entryNames, firstArgumentText, parseExampleArgs, publishedExpected} from './practice/examples/call'
import {hasPractice, sheetStatus, utcStamp} from './practice/progress'
import {lessonFromHash} from './practice/lessons/course'
import {Guide} from './practice/lessons/Guide'
import {browserStorage, PracticeStore, type Failure} from './practice/storage'
import {run, runExample, type Language, type Update} from './session'
import {Archives} from './ui/editor/Archives'
import {Editor} from './ui/editor/Editor'
import {useCourseNav} from './ui/navigation/CourseNav'
import {Prompt} from './ui/prompt/Prompt'
import {publicAsset} from './ui/public-assets'
import {publishedCases} from './ui/results/readout'
import {Results} from './ui/results/Results'
import {Art, Shell, sectionFromLocation} from './ui/shell/Shell'
import {appBase, designRest, isProgressPath, kataPath, kataSlugFromPath, sectionAddress} from './route'
import './style.css'

const Progress = __FLAGS__.progress ? lazy(() => import('./ui/progress/Progress')) : null

const intro = {
  js: 'export function phrasePalindrome(text) {\n  console.log("Checking:", text);\n  return false;\n}',
  py: 'def phrase_palindrome(text: str) -> bool:\n    print(f"Checking: {text}")\n    return False'
}
const knownIds = new Set(catalog.map(item => item.id))
const solveRule = 'A clean single-kata pass is stored in this browser only.'

type SavePhase = 'idle' | 'saving' | 'saved' | 'unsaved'

function phaseOf(store: PracticeStore): Exclude<SavePhase, 'saving'> {
  if (store.failure) return 'unsaved'
  if (hasPractice(store.state)) return 'saved'
  return 'idle'
}

function saveText(phase: SavePhase): string {
  if (phase === 'saving') return 'Saving'
  if (phase === 'saved') return 'Saved locally'
  if (phase === 'unsaved') return 'Unsaved'
  return 'Runs locally'
}

function savedDrafts(store: PracticeStore) {
  const saved: Record<string, string> = {}
  for (const item of catalog) {
    for (const language of ['js', 'py'] as const) {
      const text = store.draft(item.id, language)
      if (text !== undefined) saved[item.slug + '/' + language] = text
    }
  }
  return saved
}

const idle: Update = {phase: 'Ready'}
const retryable = new Set([
  'Startup error', 'Run error', 'Timed out', 'Stopped', 'Startup timed out', 'Invalid test results',
])

function bareSlug() {
  const hash = location.hash
  if (!hash.startsWith('#') || hash.startsWith('#/')) return ''
  try { return decodeURIComponent(hash.slice(1)) } catch { return '' }
}

function currentKata() {
  const pathSlug = kataSlugFromPath(location.pathname)
  if (pathSlug) return catalog.find(item => item.slug === pathSlug) ?? catalog[0]
  const hashSlug = bareSlug()
  return catalog.find(item => item.slug === hashSlug) ?? catalog[0]
}

function placeSection(): boolean {
  const next = sectionAddress(location.pathname, location.hash, {systemDesign, progress})
  if (!next) return false
  if (location.pathname + location.hash !== next) history.replaceState(history.state, '', next)
  return true
}

function redirectUnavailable() {
  const route = location.hash.split(/[/?]/)[1]
  const design = designRest(location.pathname) !== undefined
  const onProgress = isProgressPath(location.pathname)
  const unavailable = route === 'drills' || ((route === 'progress' || onProgress) && !progress) ||
    ((route === 'system-design' || design) && !systemDesign)
  if (unavailable && (location.hash.startsWith('#/') || design || onProgress)) {
    history.replaceState(history.state, '', kataPath(catalog[0].slug))
  }
}

function syncAddress() {
  redirectUnavailable()
  placeSection()
}

function settleAddress() {
  syncAddress()
  if (placeSection()) return
  const known = new Set(catalog.map(item => item.slug))
  const pathSlug = kataSlugFromPath(location.pathname)
  const hash = location.hash
  const section = hash.startsWith('#/')
  if (pathSlug && known.has(pathSlug)) {
    const path = location.pathname.length > 1 && location.pathname.endsWith('/')
      ? location.pathname.slice(0, -1) : location.pathname
    if (path !== location.pathname) history.replaceState(null, '', path + hash)
    return
  }
  if (section && !pathSlug) return
  const hashSlug = bareSlug()
  const slug = pathSlug ? catalog[0].slug : (known.has(hashSlug) ? hashSlug : hashSlug ? '' : catalog[0].slug)
  if (!slug) return
  history.replaceState(null, '', kataPath(slug) + (section ? hash : ''))
}

function argumentText(item: typeof catalog[number], language: Language) {
  const block = exampleBlock(item)
  const names = block.enabled ? entryNames(block.spec) : []
  return firstArgumentText(publishedCases(item.prompt, language, item.literalCases), names)
}

function App() {
  const [store] = useState(() => PracticeStore.open(browserStorage(), knownIds))
  const [kata, select] = useState(currentKata)
  const [filters, setFilters] = useState<Filters>({query: '', language: 'either', status: 'all'})
  const [section, setSection] = useState(sectionFromLocation)
  const [lessonRoute, setLessonRoute] = useState(() => lessonFromHash(location.hash))
  const [, refreshProgress] = useState(0)
  useEffect(() => {
    if (section === 'progress') document.title = 'Progress · Algo Ninja'
    if (section === 'practice') document.title = kata.title + ' · Algo Ninja'
  }, [kata, section])
  const hasDemo = kata.slug === 'phrase-palindrome'
  const [showDemo, setDemo] = useState(false)
  const demo = hasDemo && showDemo
  const [drafts, setDrafts] = useState<Record<string, string>>(() => savedDrafts(store))
  const [failure, setFailure] = useState<Failure>(store.failure)
  const [savePhase, setSavePhase] = useState<SavePhase>(() => phaseOf(store))
  const [backupNote, setBackupNote] = useState('')
  const [redoNote, setRedoNote] = useState('')
  const backupFile = useRef<HTMLInputElement>(null)
  const [lang, setLang] = useState<Language>(preferredLanguage)
  const [demos, setDemos] = useState(intro)
  const [status, setStatus] = useState<Update>(idle)
  const [logs, setLogs] = useState<ConsoleLine[]>([])
  const [selectedCase, setSelectedCase] = useState(0)
  const [argsText, setArgsText] = useState(() => argumentText(kata, lang))
  const stop = useRef<(() => void) | undefined>(undefined)
  const runId = useRef(0)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const pendingTitle = useRef(false)
  const invalidateRef = useRef<() => void>(() => {})
  const busy = !!stop.current
  const key = kata.slug + '/' + lang
  const text = demo ? demos[lang] : drafts[key] ?? kata[lang].stub
  const offer = exampleBlock(kata)
  const names = offer.enabled ? entryNames(offer.spec) : []

  useEffect(() => {
    setSelectedCase(0)
    setArgsText(argumentText(kata, lang))
  }, [kata, lang])

  function invalidate() {
    const cancel = stop.current
    // Drop the cancelled run's final update so it cannot replace this idle state.
    runId.current += 1
    stop.current = undefined
    cancel?.()
    setStatus(idle)
    setLogs([])
  }
  invalidateRef.current = invalidate

  useEffect(() => {
    function followLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const node = event.target
      if (!(node instanceof Node)) return
      const start = node instanceof Element ? node : node.parentElement
      const anchor = start?.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return
      const url = new URL(anchor.href)
      if (url.origin !== location.origin) return
      const next = url.pathname + url.search + url.hash
      const here = location.pathname + location.search + location.hash
      if (next === here) {
        event.preventDefault()
        return
      }
      if (url.pathname === location.pathname && url.search === location.search) return
      const path = url.pathname.length > 1 && url.pathname.endsWith('/') ? url.pathname.slice(0, -1) : url.pathname
      const base = appBase()
      const inApp = path === (base || '/') || path === base || kataSlugFromPath(path) !== undefined ||
        isProgressPath(path) || designRest(path) !== undefined
      if (!inApp) return
      event.preventDefault()
      history.pushState(null, '', next)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
    syncAddress()
    function change() {
      syncAddress()
      invalidateRef.current()
      setRedoNote('')
      setSection(sectionFromLocation())
      setLessonRoute(lessonFromHash(location.hash))
      if (sectionFromLocation() === 'practice' && !location.hash.startsWith('#/')) select(currentKata())
      window.scrollTo(0, 0)
    }
    document.addEventListener('click', followLink)
    window.addEventListener('hashchange', change)
    window.addEventListener('popstate', change)
    return () => {
      document.removeEventListener('click', followLink)
      window.removeEventListener('hashchange', change)
      window.removeEventListener('popstate', change)
    }
  }, [])

  useEffect(() => {
    if (!pendingTitle.current) return
    pendingTitle.current = false
    const node = titleRef.current
    const timer = window.setTimeout(() => node?.focus(), 0)
    return () => window.clearTimeout(timer)
  }, [kata, section])

  function onPick(slug: string) {
    if (section === 'progress') setDemo(false)
    if (section === 'practice' && slug === kata.slug) {
      window.setTimeout(() => titleRef.current?.focus(), 0)
      return
    }
    pendingTitle.current = true
  }

  function noteSave() {
    setFailure(store.failure)
    setSavePhase(phaseOf(store))
  }

  function start() {
    if (stop.current) return
    const id = ++runId.current
    const source = text
    const language = lang
    const suite = kata[language]
    const kataId = kata.id
    const recordable = !demo
    setLogs([])
    stop.current = run(suite, language, source, next => {
      if (id !== runId.current) return
      if (!next.phase.startsWith('Starting') && next.phase !== 'Running') stop.current = undefined
      if (recordable && next.mode !== 'example' && next.rows && (next.phase === 'Passed' || next.phase === 'Failed')) {
        store.recordRun(kataId, language, {
          kind: 'single',
          current: true,
          complete: true,
          passed: next.phase === 'Passed',
          at: utcStamp(new Date()),
        })
        noteSave()
        refreshProgress(value => value + 1)
      }
      setStatus(next)
    }, line => {
      if (id !== runId.current) return
      setLogs(rows => [...rows, line])
    })
  }

  function startExample() {
    if (stop.current || !offer.enabled) return
    const parsed = parseExampleArgs(argsText, offer.spec)
    if (!parsed.ok) {
      runId.current += 1
      setLogs([])
      setStatus({phase: 'Example input', error: parsed.message, mode: 'example'})
      return
    }
    const expected = publishedExpected(publishedCases(kata.prompt, lang, kata.literalCases), parsed.args, names)
    const id = ++runId.current
    const source = text
    const language = lang
    const entry = offer.spec.entries[language]
    setLogs([])
    stop.current = runExample({entry, args: parsed.args}, language, source, next => {
      if (id !== runId.current) return
      if (!next.phase.startsWith('Starting') && next.phase !== 'Running') stop.current = undefined
      if (next.phase === 'Example' && typeof next.value === 'string') {
        const line = expected === null
          ? `example · observed  ${next.value}\n`
          : `example · return  ${next.value}\nexample · expected  ${expected}\n`
        setLogs(rows => [...rows, line])
      }
      setStatus(next)
    }, line => {
      if (id !== runId.current) return
      setLogs(rows => [...rows, line])
    })
  }

  function onText(value: string) {
    invalidate()
    setRedoNote('')
    if (demo) {
      setDemos(all => ({...all, [lang]: value}))
      return
    }
    setDrafts(all => ({...all, [key]: value}))
    store.setDraft(kata.id, lang, value)
    noteSave()
  }

  function onDownload() {
    const blob = new Blob([store.exportText()], {type: 'application/json'})
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'algo-ninja-backup.json'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  function onBackupFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    if (file.size > MAX_BACKUP_CHARS) {
      setBackupNote('That backup was not used.')
      return
    }
    const prior = phaseOf(store)
    setSavePhase('saving')
    file.text().then(text => {
      const result = store.importText(text, () => window.confirm('Replace the drafts, progress and history stored in this browser?'))
      if (result.outcome === 'replaced') setDrafts(savedDrafts(store))
      setBackupNote(result.outcome === 'rejected' ? 'That backup was not used.' : '')
      setFailure(store.failure)
      if (store.failure) setSavePhase('unsaved')
      else if (result.outcome === 'replaced') setSavePhase('saved')
      else setSavePhase(prior)
      refreshProgress(value => value + 1)
    }, () => {
      setBackupNote('That backup was not used.')
      setSavePhase(prior)
    })
  }

  function onRetry() {
    store.retrySave()
    noteSave()
  }

  const course = useCourseNav({
    kata,
    onPick,
    languageMark: (id, lang) => sheetStatus(store.mark(id, lang)),
    solvedAt: (id, lang) => store.mark(id, lang)?.solvedAt,
  })

  return <Shell
    section={section}
    browse={section === 'practice' ? course.browse : undefined}
    catalog={section === 'practice' ? course.catalog : undefined}
    languagePicker={<LanguagePicker lang={lang} onLanguage={next => {
      invalidate()
      setRedoNote('')
      setLang(next)
    }} />}
    practiceHref={kataPath(kata.slug)}
  >
    {Progress && section === 'progress' ?
      <Suspense fallback={<main role="status">Loading progress…</main>}>
        <Progress filters={filters} onFilter={setFilters} mark={(id, language) => store.mark(id, language)}
          unsaved={savePhase === 'unsaved'} onPick={onPick} />
      </Suspense> : <>
    <main>
      <article key={kata.slug}>
        <Art className="scene" src={publicAsset('art/mountains.svg')} />
        <section>
          <div className="meta" role="group" aria-label={`Kata ${kata.id}, ${kata.difficulty}, ${kata.minutes} minutes`}>
            <b>KATA {kata.id}</b><span>{kata.difficulty}</span>{kata.minutes} min
          </div>
          <h1 ref={titleRef} tabIndex={-1}>{kata.title}</h1>
          <Prompt kata={kata} lang={lang} />
          <Guide key={kata.slug}
            slug={kata.slug}
            depth={store.hintDepth(kata.id)}
            passed={!demo && store.mark(kata.id, lang)?.passed === true}
            lessonRoute={lessonRoute}
            onReveal={() => {
              store.reveal(kata.id)
              noteSave()
              refreshProgress(value => value + 1)
            }} />
        </section>
      </article>
      <Editor
        errorLines={new Set([status.line, ...(status.rows ?? []).map(row => row.line)])}
        lang={lang}
        draftKey={demo ? 'demo/' + lang : key}
        pageKey={kata.slug}
        fileLabel={(demo ? 'demo' : 'solution') + '.' + lang}
        text={text}
        busy={busy}
        retry={status.mode !== 'example' && retryable.has(status.phase)}
        notice={demo ? 'Logging demo. Separate from your worksheet.' : solveRule}
        demoLabel={hasDemo ? (demo ? 'My worksheet' : 'Logging demo') : undefined}
        onDemo={hasDemo ? () => { invalidate(); setDemo(value => !value) } : undefined}
        onText={onText}
        onRun={start}
        onExample={startExample}
        exampleEnabled={offer.enabled && selectedCase < (kata.literalCases?.length ?? 0)}
        exampleReason={offer.enabled ? 'Choose a published input to run one example.' : offer.reason}
        onStop={() => stop.current?.()}
        onLeave={() => titleRef.current?.focus()}
        onRedo={demo ? undefined : () => {
          invalidate()
          const now = new Date()
          const stub = kata[lang].stub
          const result = store.redo({
            kataId: kata.id,
            lang,
            text,
            stub,
            at: utcStamp(now),
          })
          noteSave()
          if (!result.ok) {
            setRedoNote('The sheet was not archived. This draft is still here.')
            return
          }
          setRedoNote('')
          if (!result.changed) return
          setDrafts(all => ({...all, [key]: stub}))
          refreshProgress(value => value + 1)
        }}
        redoNote={redoNote}
        phase={status.phase}>
        {!demo && <Archives items={store.archivesFor(kata.id, lang)} />}
        <Results
          literals={kata.literalCases}
          lang={lang}
          caseIds={kata[lang].caseIds}
          index={selectedCase}
          setIndex={setSelectedCase}
          status={status}
          logs={logs}
          onClear={() => setLogs([])}
          argsText={argsText}
          onArgs={setArgsText}
          exampleEnabled={offer.enabled}
          entryNames={names}
          resetKey={kata.id + '/' + lang} />
      </Editor>
    </main>
    {course.trail}
    </>}
    <footer>
      <p className="save-state" data-save={savePhase}>{saveText(savePhase)}</p>
      {savePhase === 'unsaved' && <small className="backup-note">Download a backup to keep this sheet.</small>}
      <button type="button" className="backup" onClick={onDownload}>Download backup</button>
      {(failure === 'quota' || failure === 'failed') &&
        <button type="button" className="backup" onClick={onRetry}>Try saving again</button>}
      <button type="button" className="backup" onClick={() => backupFile.current?.click()}>Restore backup</button>
      <input ref={backupFile} type="file" accept="application/json,.json" hidden onChange={onBackupFile} />
      {backupNote ? <small className="backup-note">{backupNote}</small> : null}
      {section === 'practice' && <span>Ctrl / ⌘ + Enter to run</span>}
    </footer>
  </Shell>
}

window.addEventListener('hashchange', syncAddress, true)
window.addEventListener('popstate', syncAddress, true)
settleAddress()
createRoot(document.getElementById('root')!).render(<App />)
