import {Component, lazy, Suspense, useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react'
import {Markdown} from '../practice/lessons/markdown'
import {loadAnswer, loadIndex, loadPage, loadQuestion, type DesignIndex, type DesignPage, type DesignQuestion} from './load'
import {DesignIndex as Index} from './DesignIndex'
import {LessonChrome} from './lessons'
import {systemDesignPath} from '../route'
import {answerAnchor, designRoute, withoutOpeningTitle} from './route'

const Library = lazy(() => import('../studio/library/Library').then(module => ({default: module.Library})))
const Canvas = lazy(() => import('../studio/canvas/Canvas').then(module => ({default: module.Canvas})))

class CanvasBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = {failed: false}
  static getDerivedStateFromError() {
    return {failed: true}
  }
  componentDidCatch(error: Error) {
    console.error(error)
  }
  render() {
    if (this.state.failed) {
      return <main className="reader"><h1>System design</h1><p role="alert">The canvas could not be loaded.</p></main>
    }
    return this.props.children
  }
}

function Missing({message}: {message: string}) {
  return <main className="reader">
    <h1>System design</h1>
    <p>{message}</p>
    <a className="design-back" href={systemDesignPath()}>All questions</a>
  </main>
}

function Question({slug, title}: {slug: string, title: string}) {
  const [body, setBody] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [answer, setAnswer] = useState<string | null>(null)
  const [answerError, setAnswerError] = useState('')
  const [scrollTo, setScrollTo] = useState<string | null>(null)
  const [designing, setDesigning] = useState(false)
  const buildButton = useRef<HTMLButtonElement>(null)
  useEffect(() => { document.title = title + ' · Algo Ninja' }, [title])
  useEffect(() => {
    let live = true
    loadQuestion(slug).then(markdown => {
      if (live) setBody(markdown)
    }, () => {
      if (live) setError('The question could not be loaded.')
    })
    return () => { live = false }
  }, [slug])
  useEffect(() => {
    if (!open) return
    let live = true
    loadAnswer(slug).then(markdown => {
      if (live) setAnswer(markdown)
    }, () => {
      if (live) setAnswerError('The answer could not be loaded.')
    })
    return () => { live = false }
  }, [open, slug])
  useEffect(() => {
    if (!scrollTo || !answer) return
    document.getElementById(scrollTo)?.scrollIntoView({block: 'start'})
  }, [scrollTo, answer])

  function onClick(event: MouseEvent<HTMLElement>) {
    const target = event.target
    if (!(target instanceof Node)) return
    const start = target instanceof Element ? target : target.parentElement
    const href = start?.closest('a')?.getAttribute('href')
    if (!href) return
    const anchor = answerAnchor(href)
    if (anchor === undefined) return
    event.preventDefault()
    setScrollTo(anchor)
    setOpen(true)
  }

  if (designing) {
    return <CanvasBoundary>
      <Suspense fallback={<main className="studio"><h1>{title}</h1><p>Loading the canvas.</p></main>}>
        <Canvas
          title={title}
          brief={body ?? ''}
          slug={slug}
          onClose={() => {
            setDesigning(false)
            window.setTimeout(() => buildButton.current?.focus(), 0)
          }}
        />
      </Suspense>
    </CanvasBoundary>
  }

  return <main className="reader case-brief" onClick={onClick}>
    <a className="design-back" aria-label="All questions" href={systemDesignPath()}>← All questions</a>
    <div className="case-heading">
      <h1>{title}</h1>
      {body && <button ref={buildButton} className="studio-open" type="button" onClick={() => {
        setDesigning(true)
        window.scrollTo(0, 0)
      }}>Build design</button>}
    </div>
    {error ? <p role="alert">{error}</p> : body ? <Markdown source={withoutOpeningTitle(body)} /> : <p>Loading.</p>}
    <details
      key={slug}
      open={open}
      onToggle={event => {
        setOpen(event.currentTarget.open)
      }}
    >
      <summary>Answers</summary>
      {answerError ? <p role="alert">{answerError}</p> : null}
      {answer ? <Markdown source={answer} /> : null}
    </details>
  </main>
}

function Page({slug, title, lessons, firstQuestion}: {
  slug: string
  title: string
  lessons: readonly DesignPage[]
  firstQuestion?: DesignQuestion
}) {
  const [body, setBody] = useState<string | null>(null)
  const [error, setError] = useState('')
  useEffect(() => { document.title = title + ' · Algo Ninja' }, [title])
  useEffect(() => {
    let live = true
    loadPage(slug).then(markdown => {
      if (live) setBody(markdown)
    }, () => {
      if (live) setError('The page could not be loaded.')
    })
    return () => { live = false }
  }, [slug])
  return <main className="reader">
    <LessonChrome slug={slug} lessons={lessons} firstQuestion={firstQuestion} />
    <h1>{title}</h1>
    {error ? <p role="alert">{error}</p> : body ? <Markdown source={withoutOpeningTitle(body)} /> : <p>Loading.</p>}
  </main>
}

export function Reader() {
  const [pathname, setPathname] = useState(location.pathname)
  const [index, setIndex] = useState<DesignIndex | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const sync = () => setPathname(location.pathname)
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])
  useEffect(() => {
    let live = true
    loadIndex().then(next => {
      if (live) setIndex(next)
    }, () => {
      if (live) setFailed(true)
    })
    return () => { live = false }
  }, [])
  if (failed) return <Missing message="The questions could not be loaded." />
  if (!index) return <main className="reader"><h1>System design</h1><p>Loading.</p></main>
  const route = designRoute(pathname)
  if (route.kind === 'library') {
    return <Suspense fallback={<main className="reader"><h1>Component library</h1><p>Loading.</p></main>}>
      <Library />
    </Suspense>
  }
  if (route.kind === 'index') return <Index questions={index.questions} lessons={index.lessons} />
  if (route.kind === 'page') {
    const page = index.pages.find(item => item.slug === route.slug)
    if (!page) return <Missing message="That page is not in this course." />
    return <Page
      key={page.slug}
      slug={page.slug}
      title={page.title}
      lessons={index.lessons}
      firstQuestion={index.questions[0]}
    />
  }
  if (route.kind === 'question') {
    const question = index.questions.find(item => item.slug === route.slug)
    if (!question) return <Missing message="That question is not in this course." />
    return <Question key={question.slug} slug={question.slug} title={question.title} />
  }
  return <Missing message="That question is not in this course." />
}
