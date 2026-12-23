import {useEffect, useRef, useState} from 'react'
import {lessonTitle, loadGuide, loadKataLesson, loadLesson, loadWalkthrough, type GuideText} from './course'
import {Markdown} from './markdown'
import {followKata, kataPath, showKata} from '../../route'

export function Guide({
  slug,
  depth,
  passed,
  lessonRoute,
  onReveal,
}: {
  slug: string
  depth: number
  passed: boolean
  lessonRoute: string | null
  onReveal: () => void
}) {
  const [guide, setGuide] = useState<GuideText | null>(null)
  const [isStudy, setIsStudy] = useState(false)
  const request = useRef(0)
  const [walkthrough, setWalkthrough] = useState<string | null>(null)
  const [shared, setShared] = useState<string | null>(null)
  const [hintError, setHintError] = useState('')
  const [lessonError, setLessonError] = useState('')
  const [opening, setOpening] = useState(false)
  const claimed = useRef(depth)
  const busy = useRef(false)
  const needsGuide = depth > 0 || passed

  useEffect(() => { claimed.current = depth }, [depth])

  useEffect(() => {
    if (!needsGuide) return
    let live = true
    loadGuide(slug).then(next => {
      if (live) setGuide(next)
    }, () => {
      if (live) setHintError('The hint could not be loaded.')
    })
    return () => { live = false }
  }, [slug, needsGuide])

  useEffect(() => {
    if (!lessonRoute) return
    let live = true
    setLessonError('')
    loadLesson(lessonRoute).then(next => {
      if (live) setShared(next)
    }, () => {
      if (live) setLessonError('The lesson could not be loaded.')
    })
    return () => { live = false }
  }, [lessonRoute])

  function onHint() {
    if (claimed.current >= 3 || busy.current) return
    const previous = claimed.current
    claimed.current += 1
    busy.current = true
    setOpening(true)
    setHintError('')
    loadGuide(slug).then(next => {
      setGuide(next)
      onReveal()
    }, () => {
      claimed.current = previous
      setHintError('The hint could not be loaded.')
    }).finally(() => {
      busy.current = false
      setOpening(false)
    })
  }

  function onLesson(study: boolean) {
    const current = ++request.current
    if (lessonRoute) showKata(slug)
    setLessonError('')
    setWalkthrough(null)
    const load = study ? loadKataLesson : loadWalkthrough
    load(slug).then(next => {
      if (request.current !== current) return
      setIsStudy(study)
      setWalkthrough(next)
    }, () => {
      if (request.current !== current) return
      setWalkthrough(null)
      setLessonError('The lesson could not be loaded.')
    })
  }

  const shown = guide ? guide.hints.slice(0, depth) : []
  const followups = passed && guide && guide.followups.trim() !== '' ? guide.followups : ''
  const lessonReady = passed || depth >= 3
  const showWalkthrough = walkthrough !== null && lessonRoute === null

  return <>
    {shown.length > 0 && <ol className="hint-list" aria-label="Hints">
      {shown.map((hint, index) => <li key={index} data-hint={index + 1}><Markdown source={hint} /></li>)}
    </ol>}
    {followups !== '' && <section aria-label="Follow-ups" data-followups>
      <h2>Follow-ups</h2>
      <Markdown source={followups} />
    </section>}
    {showWalkthrough && <section aria-label={isStudy ? 'Lesson' : 'Walkthrough'} data-study={isStudy || undefined} data-walkthrough={!isStudy || undefined}>
      <Markdown source={walkthrough} />
    </section>}
    {lessonRoute && shared && <article aria-label={lessonTitle(shared)} data-lesson={lessonRoute}>
      <p><a className="guide-back" href={kataPath(slug)} onClick={event => followKata(event, slug)}>Back to the kata</a></p>
      <Markdown source={shared} />
    </article>}
    <div className="prompt-foot">
      <span data-slot="hint-depth">
        {depth > 0 && <span className="guide-note">Hint {depth} of 3</span>}
        {depth < 3 && <button type="button" onClick={onHint} disabled={opening}>Next hint</button>}
        {hintError && <span role="alert">{hintError}</span>}
      </span>
      <span data-slot="lesson">
        {lessonReady && <>
          <button type="button" onClick={() => onLesson(true)}>Lesson</button>
          <button type="button" onClick={() => onLesson(false)}>Walkthrough</button>
        </>}
        {lessonError && <span role="alert">{lessonError}</span>}
      </span>
    </div>
  </>
}
