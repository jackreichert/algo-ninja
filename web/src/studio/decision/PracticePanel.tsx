import {useEffect, useState} from 'react'
import type {StudioDraft} from '../../../studio-core/model/draft.mjs'
import {Markdown} from '../../practice/lessons/markdown'
import {loadAnswer} from '../../reader/load'
import {markdownSection} from '../session/sections'
import {usePracticeClock} from '../session/usePracticeClock'
import {ReferenceDiagram} from './ReferenceDiagram'
import {
  assumptionLines,
  assumptionsFromText,
  clarifyingQuestions,
  CLARIFYING_SECTION,
  DECISION_PROMPTS,
  decisionScenario,
  readDecision,
  REVIEW_DIMENSIONS,
  WORKED_SECTION,
  writeDecision,
  type DecisionAnswers,
  type DecisionPromptId,
} from './text'

function useAnswerSection(open: boolean, title: string, slug: string) {
  const [body, setBody] = useState<string | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    if (!open) return undefined
    let live = true
    setError('')
    loadAnswer(slug).then(markdown => {
      if (!live) return
      const section = markdownSection(markdown, title)
      if (section) setBody(section)
      else setError('That section could not be opened.')
    }, () => {
      if (live) setError('That section could not be loaded.')
    })
    return () => { live = false }
  }, [open, slug, title])
  return {body: open ? body : null, error: open ? error : ''}
}

function SectionBody({body, error}: {body: string | null, error: string}) {
  if (error) return <p role="alert">{error}</p>
  if (!body) return <p>Loading.</p>
  return <Markdown source={body} />
}

export function PracticePanel({
  hasReference = true,
  draft,
  slug,
  brief,
  onAssumptions,
  onDecision,
  onNewAttempt,
}: {
  hasReference?: boolean
  draft: StudioDraft
  slug: string
  brief: string
  onAssumptions: (assumptions: string[]) => void
  onDecision: (decision: string) => void
  onNewAttempt: () => void
}) {
  const prompts = draft.exerciseId === 'notifications' ? DECISION_PROMPTS : DECISION_PROMPTS.map(prompt =>
    prompt.id === 'retry' ? {...prompt, label: 'What would you do first, and why?'} : prompt)
  const clock = usePracticeClock()
  const savedAssumptions = assumptionLines(draft.assumptions)
  const [assumptionText, setAssumptionText] = useState(savedAssumptions)
  const [assumptionSeen, setAssumptionSeen] = useState(savedAssumptions)
  if (savedAssumptions !== assumptionSeen) {
    setAssumptionSeen(savedAssumptions)
    setAssumptionText(savedAssumptions)
  }

  const [answers, setAnswers] = useState<DecisionAnswers>(() => readDecision(draft.decision, prompts).answers)
  const [unmatched, setUnmatched] = useState(() => readDecision(draft.decision, prompts).unmatched)
  const [decisionSeen, setDecisionSeen] = useState(draft.decision)
  if (draft.decision !== decisionSeen) {
    const next = readDecision(draft.decision, prompts)
    setDecisionSeen(draft.decision)
    setAnswers(next.answers)
    setUnmatched(next.unmatched)
  }

  const [clarifying, setClarifying] = useState(false)
  const [worked, setWorked] = useState(false)
  const [diagram, setDiagram] = useState(false)
  const clarifyingSection = useAnswerSection(clarifying, CLARIFYING_SECTION, slug)
  const workedSection = useAnswerSection(worked, WORKED_SECTION, slug)
  const questions = clarifyingQuestions(brief)
  const scenario = decisionScenario(brief)

  function startBlank() {
    if (!window.confirm('Start a blank attempt? This replaces the design on this canvas.')) return
    setClarifying(false)
    setWorked(false)
    setDiagram(false)
    clock.reset()
    onNewAttempt()
  }

  function saveAssumptions() {
    onAssumptions(assumptionsFromText(assumptionText))
  }

  function saveDecision() {
    onDecision(writeDecision(answers, prompts))
  }

  function editAnswer(id: DecisionPromptId, value: string) {
    setAnswers(current => ({...current, [id]: value}))
  }

  return <section className="studio-practice" aria-label="Practice">
    <h2>Practice</h2>
    <p role="timer" aria-label="Practice clock" data-clock={clock.state}>{clock.text}</p>
    {clock.state === 'untimed' ? <button type="button" onClick={clock.start}>Use a clock</button> : <>
      {clock.state === 'paused'
        ? <button type="button" onClick={clock.resume}>Resume clock</button>
        : <button type="button" onClick={clock.pause}>Pause clock</button>}
      <button type="button" onClick={clock.reset}>Practice untimed</button>
    </>}
    <button type="button" onClick={startBlank}>New attempt</button>

    <h3>Clarifying questions</h3>
    <ol>
      {questions.map(question => <li key={question}>{question}</li>)}
    </ol>
    <button type="button" aria-expanded={clarifying} onClick={() => setClarifying(open => !open)}>
      {clarifying ? 'Hide clarifying answers' : 'Show clarifying answers'}
    </button>
    {clarifying ? <div data-clarifying="open">
      <SectionBody body={clarifyingSection.body} error={clarifyingSection.error} />
    </div> : null}

    <h3>Assumptions</h3>
    <label className="studio-field">Assumptions
      <textarea value={assumptionText} onChange={event => setAssumptionText(event.target.value)} />
    </label>
    <button type="button" onClick={saveAssumptions}>Save assumptions</button>
    <ul aria-label="Saved assumptions">
      {draft.assumptions.map((item, index) => <li key={`${index}:${item}`}>{item}</li>)}
    </ul>

    <h3>Decision</h3>
    <p>{scenario}</p>
    {prompts.map(prompt => <label key={prompt.id} className="studio-field">{prompt.label}
      <textarea
        value={answers[prompt.id]}
        onChange={event => editAnswer(prompt.id, event.target.value)}
      />
    </label>)}
    <button type="button" onClick={saveDecision}>Save decision</button>
    {unmatched ? <p>Saved response</p> : null}
    {unmatched ? <p>{unmatched}</p> : null}

    <section aria-label="Decision dimensions">
      <h3>Decision dimensions</h3>
      <p>Separate from the structural check. Nothing here is graded from your wording.</p>
      <ul>
        {REVIEW_DIMENSIONS.map(item => <li key={item.name}>
          <strong>{item.name}</strong>
          <span>Named: {item.named}</span>
          <span>Demonstrated: {item.demonstrated}</span>
        </li>)}
      </ul>
    </section>

    <button type="button" aria-expanded={worked} onClick={() => setWorked(open => !open)}>
      {worked ? 'Close worked review' : 'Open worked review'}
    </button>
    {worked ? <div data-worked-review="open">
      <SectionBody body={workedSection.body} error={workedSection.error} />
    </div> : null}

    {hasReference && <button type="button" aria-expanded={diagram} onClick={() => setDiagram(open => !open)}>
      {diagram ? 'Close reference diagram' : 'Open reference diagram'}
    </button>}
    {diagram ? <ReferenceDiagram draft={draft} slug={slug} exerciseId={draft.exerciseId} /> : null}
  </section>
}
