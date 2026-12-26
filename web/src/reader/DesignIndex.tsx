import {useEffect, useState} from 'react'
import {systemDesignPath} from '../route'
import {offersDesign} from './pilot'
import type {DesignPage, DesignQuestion} from './load'
import './design-index.css'

// Decorative paths are independent of the exercise rubric and reference design.
function SignalArt({variant}: {variant: number}) {
  return <svg className="signal-art" viewBox="0 0 200 180" fill="none" aria-hidden="true">
    <g stroke="currentColor">
      {[54, 72, 90].map(r => <circle key={r} cx="104" cy="90" r={r} opacity=".2" strokeDasharray="3 5"/>)}
      <path d="M0 90h49m110 0h42M104 0v35m0 110v35" opacity=".4"/>
      {variant === 0 ? <>
        {[30,56,82,108,134].map((y,i) => <g key={y}>
          <path d={`M22 ${y}h35l${Math.abs(82-y)} ${82-y}h57`} opacity=".45"/>
          <circle cx="22" cy={y} r="3" fill="currentColor"/>
          <rect x="97" y={y+1} width="29" height="17" rx="4" fill="#212e32"/>
          <path d={`M103 ${y+9}h16`} strokeWidth="2" opacity={1-i*.15}/>
        </g>)}
        <path d="M139 65h10v50h-10m10-25h31l-6-6m6 6-6 6" strokeWidth="2"/>
      </> : <>
        {[31,90,149].map(y => <g key={y}>
          <path d={`M60 90H95Q108 90 108 ${y === 90 ? 90 : y < 90 ? 77 : 103}V${y}H150`}/>
          <rect x="144" y={y-13} width="26" height="26" rx="7" fill="#213234"/>
          <circle cx="157" cy={y} r="4" fill="currentColor"/>
        </g>)}
        <rect x="36" y="70" width="42" height="42" rx="11" fill="#213234" strokeWidth="2"/>
        <path d="M45 82h24v17H45zM45 82l12 10 12-10" strokeWidth="1.5"/>
      </>}
    </g>
  </svg>
}

export function DesignIndex({questions, lessons = []}: {
  questions: readonly DesignQuestion[]
  lessons?: readonly DesignPage[]
}) {
  const [query, setQuery] = useState('')
  useEffect(() => { document.title = 'System design · Algo Ninja' }, [])
  const labs = questions.filter(item => ['15-rate-limiter', '16-notifications'].includes(item.slug))
  const needle = query.trim().toLowerCase()
  const matches = questions.filter(q => [q.title,q.excerpt,q.slug].some(text => text.toLowerCase().includes(needle)))
  return <main className="reader design-index">
    <div className="design-intro">
      <div><h1>System design</h1>
        <p>Sketch a system, explain your choices and check how your design holds up.</p>
        {lessons.length > 0 ? <p className="design-lessons">
          Read the lessons in order, then try a question.{' '}
          <a href={systemDesignPath(`page/${lessons[0].slug}`)}>Start with {lessons[0].title}</a>
          {' · '}
          <a href={systemDesignPath('page/principles')}>All {lessons.length} lessons</a>
        </p> : <p>Read the <a href={systemDesignPath('page/principles')}>principles</a> first. Then open a question and try it.</p>}
      </div>
      <a href={systemDesignPath('library')} className="library-link">
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z"/>
        </svg>Component library
      </a>
    </div>
    {labs.length > 0 && <section className="design-labs" aria-label="Interactive exercises">
      {labs.map((item,index) => <a className="design-lab" key={item.slug} href={systemDesignPath(item.slug)}>
        <SignalArt variant={index%2}/>
        <div className="design-label">Featured studio</div>
        <h2>{item.title}</h2>
        <p>{item.excerpt}</p>
        <strong>Open brief <span aria-hidden="true">→</span></strong>
      </a>)}
    </section>}
    <div className="design-filter">
      <h2>Question bank <small>{matches.length}</small></h2>
      <input type="search" placeholder="Search questions" aria-label="Search design questions"
        value={query} onChange={e => setQuery(e.target.value)}/>
    </div>
    <ul className="design-list">
      {matches.map(question => <li key={question.slug}>
        <a href={systemDesignPath(question.slug)}>
          <span className="case-no">{question.slug.split('-')[0]}</span>
          <span className="design-title">{question.title}</span>
          <small>{offersDesign(question.slug) ? 'Studio' : 'Sketch'}</small>
          <span aria-hidden="true">↗</span>
        </a>
      </li>)}
    </ul>
    {!matches.length && <p>No questions found. <button onClick={() => setQuery('')}>Clear search</button></p>}
  </main>
}
