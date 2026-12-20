import type {MouseEvent} from 'react'
import {Markdown} from '../../practice/lessons/markdown'
import {answerAnchor, withoutOpeningTitle} from '../../reader/route'

export function Brief({source}: {source: string}) {
  function onClick(event: MouseEvent<HTMLElement>) {
    const target = event.target
    if (!(target instanceof Node)) return
    const start = target instanceof Element ? target : target.parentElement
    const href = start?.closest('a')?.getAttribute('href')
    if (!href || answerAnchor(href) === undefined) return
    event.preventDefault()
  }

  return <div onClick={onClick}>
    <h2 id="studio-brief" tabIndex={-1}>Brief</h2>
    {source.trim()
      ? <Markdown source={withoutOpeningTitle(source)} />
      : <p>The brief could not be loaded.</p>}
  </div>
}
