import {Component, lazy, Suspense, useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react'
import {Markdown} from '../practice/lessons/markdown'
import {loadAnswer, loadIndex, loadPage, loadQuestion, type DesignIndex, type DesignQuestion} from './load'
import {offersDesign} from './pilot'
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
    <a className="design-back" href="#/system-design">All questions</a>
  </main>
}

function Index({questions}: {questions: readonly DesignQuestion[]}) {
  useEffect(() => { document.title = 'System design · Algo Dojo' }, [])
  return <main className="reader">
    <h1>System design</h1>
    <p>Open a question. The answer stays closed until you reveal it.</p>
    <p><a className="design-back" href="#/system-design/library">Component library</a></p>
    <ul className="design-list">
      {questions.map(question => <li key={question.slug}>
        <a href={`#/system-design/${question.slug}`}>
          <span className="design-title">{question.title}</span>
          <small>{question.excerpt}</small>
        </a>
      </li>)}
    </ul>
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
  useEffect(() => { document.title = title + ' · Algo Dojo' }, [title])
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

  if (designing && offersDesign(slug)) {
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

  return <main className="reader" onClick={onClick}>
    <p><a className="design-back" href="#/system-design">All questions</a></p>
    <h1>{title}</h1>
    {error ? <p role="alert">{error}</p> : body ? <Markdown source={withoutOpeningTitle(body)} /> : <p>Loading.</p>}
    {body && offersDesign(slug) ? <p><button ref={buildButton} className="studio-open" type="button" onClick={() => setDesigning(true)}>Build design</button></p> : null}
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

function Page({slug, title}: {slug: string, title: string}) {
  const [body, setBody] = useState<string | null>(null)
  const [error, setError] = useState('')
  useEffect(() => { document.title = title + ' · Algo Dojo' }, [title])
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
    <p><a className="design-back" href="#/system-design">All questions</a></p>
    <h1>{title}</h1>
    {error ? <p role="alert">{error}</p> : body ? <Markdown source={withoutOpeningTitle(body)} /> : <p>Loading.</p>}
  </main>
}

export function Reader() {
  const [hash, setHash] = useState(location.hash)
  const [index, setIndex] = useState<DesignIndex | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const sync = () => setHash(location.hash)
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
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
  const route = designRoute(hash)
  if (route.kind === 'library') {
    return <Suspense fallback={<main className="reader"><h1>Component library</h1><p>Loading.</p></main>}>
      <Library />
    </Suspense>
  }
  if (route.kind === 'index') return <Index questions={index.questions} />
  if (route.kind === 'page') {
    const page = index.pages.find(item => item.slug === route.slug)
    if (!page) return <Missing message="That page is not in this course." />
    return <Page key={page.slug} slug={page.slug} title={page.title} />
  }
  if (route.kind === 'question') {
    const question = index.questions.find(item => item.slug === route.slug)
    if (!question) return <Missing message="That question is not in this course." />
    return <Question key={question.slug} slug={question.slug} title={question.title} />
  }
  return <Missing message="That question is not in this course." />
}
