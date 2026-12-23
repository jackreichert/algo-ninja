import {History} from './AttemptHistory'
import {parseRubric} from '../../../studio-core/model/exercise.mjs'
import {useEffect, useId, useMemo, useState, type FormEvent} from 'react'
import type {StudioDraft} from '../../../studio-core/model/draft.mjs'
import {
  capacityReady,
  locateFinding,
  reviewPhase,
  runCapacity,
  scenarioFromFields,
  STATUS_ORDER,
  type CapacitySide,
  type EvidenceMark,
  type LocatedFinding,
  type ScenarioField,
  type ScenarioInput,
} from './session'
import {useReview} from './useReview'

const FIELDS: {field: ScenarioField, label: string}[] = [
  {field: 'recipients', label: 'Recipients'},
  {field: 'windowSeconds', label: 'Window seconds'},
  {field: 'providerRequestsPerSecond', label: 'Provider requests per second'},
  {field: 'reservedRequestsPerSecond', label: 'Reserved requests per second'},
  {field: 'requestsPerRecipient', label: 'Requests per recipient'},
  {field: 'alternativeWindowSeconds', label: 'Alternative window seconds'},
]

const BLANK_FIELDS: Record<ScenarioField, string> = {
  recipients: '',
  windowSeconds: '',
  providerRequestsPerSecond: '',
  reservedRequestsPerSecond: '',
  requestsPerRecipient: '',
  alternativeWindowSeconds: '',
}

const FIGURES: {key: keyof CapacitySide, label: string}[] = [
  {key: 'demandRequests', label: 'Demand'},
  {key: 'demandPerSecond', label: 'Demand per second'},
  {key: 'availablePerSecond', label: 'Available per second'},
  {key: 'attempts', label: 'Attempts'},
  {key: 'shortfall', label: 'Shortfall'},
  {key: 'minimumSeconds', label: 'Minimum seconds'},
  {key: 'planningMinutes', label: 'Planning minutes'},
]

type CapacityView =
  | {phase: 'pending'}
  | {phase: 'invalid'}
  | {phase: 'ready', input: ScenarioInput, comparison: ReturnType<typeof runCapacity>}

function figureText(value: CapacitySide[keyof CapacitySide]): string {
  if (value === null || value === undefined) return 'not defined'
  if (typeof value === 'number') return String(value)
  if (typeof value === 'object' && 'numerator' in value && 'denominator' in value) {
    return `${value.numerator}/${value.denominator}`
  }
  return ''
}

function evidenceText(draft: StudioDraft, finding: LocatedFinding): string {
  const nodes = finding.evidenceIds.nodes.flatMap(id => {
    const node = draft.nodes.find(item => item.id === id)
    return node ? [node.label] : []
  })
  const edges = finding.evidenceIds.edges.flatMap(id => {
    const edge = draft.edges.find(item => item.id === id)
    if (!edge) return []
    const from = draft.nodes.find(node => node.id === edge.from)?.label ?? edge.from
    const to = draft.nodes.find(node => node.id === edge.to)?.label ?? edge.to
    return [`${edge.operation} from ${from} to ${to}`]
  })
  const parts = [...nodes, ...edges]
  if (parts.length === 0) return 'No graph evidence.'
  return `Evidence: ${parts.join(', ')}.`
}

function CapacityColumn({
  title,
  windowSeconds,
  side,
}: {
  title: string
  windowSeconds: number
  side: CapacitySide
}) {
  return <div role="group" aria-label={title}>
    <h3>{title}</h3>
    <p>{windowSeconds} seconds</p>
    <ul>
      {FIGURES.map(figure => {
        const unit = side.units?.[figure.key] ?? ''
        return <li key={figure.key}>
          <strong>{figure.label}</strong> {figureText(side[figure.key])} {unit}
        </li>
      })}
    </ul>
    <p>{side.status}</p>
  </div>
}

function FindingHints({hints, requirement}: {hints: readonly string[], requirement: string}) {
  const [depth, setDepth] = useState(0)
  const id = useId()
  const label = depth === hints.length ? 'Hide hints' : `Show hint ${depth + 1} of ${hints.length}`
  return <div className="studio-hints">
    <button type="button" aria-label={`${label} for ${requirement}`} aria-controls={id}
      onClick={() => setDepth(depth === hints.length ? 0 : depth + 1)}>
      {label}
    </button>
    <div id={id} aria-live="polite" aria-relevant="additions">
      {hints.slice(0, depth).map((hint, index) =>
        <p key={hint}><strong>Hint {index + 1}</strong> {hint}</p>)}
    </div>
  </div>
}

export function ReviewPanel({
  draft,
  scenarioOpen,
  rubric,
  rubricVersion,
  showCapacity,
  onHighlight,
}: {
  draft: StudioDraft
  scenarioOpen: boolean
  rubric: unknown
  rubricVersion: number
  showCapacity: boolean
  onHighlight: (mark: EvidenceMark | null) => void
}) {
  const review = useReview(draft, rubric, rubricVersion)
  const hints = useMemo(() => {
    const parsed = parseRubric(rubric)
    return new Map(parsed.ok ? parsed.rubric.rules.map(rule => [rule.id, rule.hints]) : [])
  }, [rubric])
  const phase = reviewPhase(review.model, draft, rubricVersion)
  const report = review.model.report
  const [selected, setSelected] = useState<string | null>(null)
  const [fields, setFields] = useState(BLANK_FIELDS)
  const [capacity, setCapacity] = useState<CapacityView>({phase: 'pending'})
  useEffect(() => {
    if (!scenarioOpen) setCapacity({phase: 'pending'})
  }, [scenarioOpen])
  const summary = phase === 'current' && report?.phase === 'ready'
    ? report.summary
    : phase === 'stale'
      ? 'This check is out of date.'
      : ''

  function check() {
    setSelected(null)
    onHighlight(null)
    review.check()
  }

  function choose(finding: LocatedFinding, control: HTMLButtonElement) {
    const mark = locateFinding(draft, finding)
    setSelected(finding.ruleId)
    onHighlight(mark)
    if (mark.focusId) return
    window.setTimeout(() => control.focus(), 0)
  }

  function supply(event: FormEvent) {
    event.preventDefault()
    if (!scenarioOpen) {
      setCapacity({phase: 'pending'})
      return
    }
    const parsed = scenarioFromFields(fields)
    if (!parsed.ok) {
      setCapacity(parsed.pending ? {phase: 'pending'} : {phase: 'invalid'})
      return
    }
    const comparison = runCapacity(parsed.input)
    if (!capacityReady(comparison.baseline) || !capacityReady(comparison.alternative)) {
      setCapacity({phase: 'invalid'})
      return
    }
    setCapacity({phase: 'ready', input: parsed.input, comparison})
  }

  return <>
    <section className="studio-review" aria-label="Review" data-review={phase}>
      <h2>Review</h2>
      <button type="button" onClick={check}>{report ? 'Check again' : 'Check structure'}</button>
      <p className="studio-review-summary" role="status" aria-live="polite" aria-atomic="true">{summary}</p>
      {phase === 'failed' ? <p role="alert">The check did not finish. Nothing was graded.</p> : null}
      {report?.phase === 'ready' ? <>
        <ul className="studio-counts" aria-label="Status counts">
          {STATUS_ORDER.map(status => <li key={status} data-count={status}>{status} {report.counts[status]}</li>)}
        </ul>
        <ol className="studio-findings">
          {report.findings.map(finding => {
            const prompts = phase === 'current' && review.model.pendingId === null &&
              (finding.status === 'Gap' || finding.status === 'Needs detail') && hints.get(finding.ruleId)
            return <li key={finding.ruleId}>
              <button
                type="button"
                data-finding={finding.ruleId}
                data-finding-status={finding.status}
                data-path={finding.path.join(' ')}
                data-evidence-edges={finding.evidenceIds.edges.join(' ')}
                aria-pressed={selected === finding.ruleId}
                onClick={event => choose(finding, event.currentTarget)}
              >
                {finding.status}. {finding.requirement || finding.explanation}
              </button>
              <p>{finding.explanation}</p>
              {finding.followUp ? <p>Follow-up: {finding.followUp}</p> : null}
              <p>{evidenceText(draft, finding)}</p>
              {prompts && <FindingHints
                key={`${draft.exerciseId}-${review.model.nextId}`}
                requirement={finding.requirement}
                hints={prompts} />}
            </li>
          })}
        </ol>
      </> : null}
    </section>
    <History key={draft.exerciseId} exerciseId={draft.exerciseId} rubricVersion={rubricVersion}
      report={phase === 'current' && review.model.pendingId === null && draft.nodes.length > 0 ? report : null} />
    {showCapacity ? <section className="studio-capacity" aria-label="Capacity" data-scenario={scenarioOpen ? 'ready' : 'pending'}>
      <h2>Capacity</h2>
      {capacity.phase === 'pending' ? <p>Capacity is pending until the scenario inputs are supplied.</p> : null}
      {scenarioOpen
        ? <p>Scenario inputs are open for the assumptions saved with this draft.</p>
        : <p>Save an assumption to open the scenario inputs.</p>}
      {capacity.phase === 'invalid' ? <p role="alert">Those scenario inputs could not be compared.</p> : null}
      <form onSubmit={supply}>
        {FIELDS.map(item => <label key={item.field} className="studio-field">{item.label}
          <input
            inputMode="numeric"
            disabled={!scenarioOpen}
            value={fields[item.field]}
            onChange={event => setFields(current => ({...current, [item.field]: event.target.value}))}
          />
        </label>)}
        <button type="submit" disabled={!scenarioOpen}>Supply scenario inputs</button>
      </form>
      {capacity.phase === 'ready' ? <div className="studio-capacity-compare">
        <CapacityColumn
          title="Baseline"
          windowSeconds={capacity.input.windowSeconds}
          side={capacity.comparison.baseline}
        />
        <CapacityColumn
          title="Alternative"
          windowSeconds={capacity.input.alternativeWindowSeconds}
          side={capacity.comparison.alternative}
        />
      </div> : null}
    </section> : null}
  </>
}
