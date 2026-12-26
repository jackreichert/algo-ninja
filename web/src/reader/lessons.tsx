import type {DesignPage, DesignQuestion} from './load'
import {systemDesignPath} from '../route'

export type LessonBar =
  | {kind: 'index', start: DesignPage}
  | {kind: 'lesson', place: number, total: number, previous: DesignPage | null, next: DesignPage | null}
  | {kind: 'page'}

export function lessonBar(slug: string, lessons: readonly DesignPage[]): LessonBar {
  if (slug === 'principles' && lessons.length > 0) return {kind: 'index', start: lessons[0]}
  const at = lessons.findIndex(item => item.slug === slug)
  if (at < 0) return {kind: 'page'}
  return {
    kind: 'lesson',
    place: at + 1,
    total: lessons.length,
    previous: at > 0 ? lessons[at - 1] : null,
    next: at + 1 < lessons.length ? lessons[at + 1] : null,
  }
}

export function LessonChrome({slug, lessons, firstQuestion}: {
  slug: string
  lessons: readonly DesignPage[]
  firstQuestion?: DesignQuestion
}) {
  const bar = lessonBar(slug, lessons)
  if (bar.kind === 'page') {
    return <p><a className="design-back" href={systemDesignPath()}>All questions</a></p>
  }
  if (bar.kind === 'index') {
    return <p className="lesson-nav">
      <a className="design-back" href={systemDesignPath()}>All questions</a>
      <a className="design-back lesson-next" href={systemDesignPath(`page/${bar.start.slug}`)}>Start with {bar.start.title}</a>
    </p>
  }
  return <nav className="lesson-nav" aria-label="Lessons">
    {bar.previous
      ? <a className="design-back" href={systemDesignPath(`page/${bar.previous.slug}`)}>← {bar.previous.title}</a>
      : <a className="design-back" href={systemDesignPath('page/principles')}>← All principles</a>}
    <span className="lesson-place">{bar.place} of {bar.total}</span>
    {bar.next
      ? <a className="design-back lesson-next" href={systemDesignPath(`page/${bar.next.slug}`)}>{bar.next.title} →</a>
      : firstQuestion
        ? <a className="design-back lesson-next" href={systemDesignPath(firstQuestion.slug)}>Try {firstQuestion.title} →</a>
        : <span className="lesson-next"/>}
  </nav>
}
