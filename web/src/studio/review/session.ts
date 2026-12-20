import {evaluate} from '../../../studio-core/evaluation/index.mjs'
import {SEVERITY} from '../../../studio-core/evaluation/predicates.mjs'
import {projectSemantics, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {compareCapacity} from '../../../studio-core/scenarios/capacity.mjs'
import {pilotRubric, requirementText} from './rubric'

export type FindingStatus = 'Gap' | 'Needs detail' | 'Discuss' | 'Met'

export const STATUS_ORDER = SEVERITY as readonly FindingStatus[]

export type StatusCounts = Record<FindingStatus, number>

export type LocatedFinding = {
  ruleId: string
  status: FindingStatus
  requirement: string
  explanation: string
  followUp: string
  evidenceIds: {nodes: string[], edges: string[]}
  path: string[]
}

export type EvidenceMark = {
  nodes: string[]
  edges: string[]
  focusId: string | null
  status: FindingStatus
  label: string
}

export type CheckOutcome =
  | {ok: true, findings: LocatedFinding[], counts: StatusCounts, summary: string}
  | {ok: false}

type ReadyReport = {
  phase: 'ready'
  semanticKey: string
  rubricVersion: number
  semanticRevision: number
  findings: LocatedFinding[]
  counts: StatusCounts
  summary: string
}

type FailedReport = {
  phase: 'failed'
  semanticKey: string
  rubricVersion: number
  semanticRevision: number
}

export type ReviewReport = ReadyReport | FailedReport

export type ReviewModel = {
  semanticKey: string
  rubricVersion: number
  semanticRevision: number
  nextId: number
  pendingId: number | null
  report: ReviewReport | null
}

export type CheckRequest = {
  id: number
  semanticRevision: number
  semanticKey: string
  rubricVersion: number
}

type Evaluator = (graph: StudioDraft, rubric: unknown) => unknown

type CapacityValue = number | {numerator: number, denominator: number} | null

export type CapacitySide = {
  ok?: boolean
  status?: string
  errors?: {message?: string}[]
  units?: Record<string, string>
  demandRequests?: CapacityValue
  demandPerSecond?: CapacityValue
  availablePerSecond?: CapacityValue
  attempts?: CapacityValue
  shortfall?: CapacityValue
  minimumSeconds?: CapacityValue
  planningMinutes?: CapacityValue
}

export type CapacityComparison = {
  baseline: CapacitySide
  alternative: CapacitySide
}

const SCENARIO_FIELDS = [
  'recipients',
  'windowSeconds',
  'providerRequestsPerSecond',
  'reservedRequestsPerSecond',
  'requestsPerRecipient',
  'alternativeWindowSeconds',
] as const

export type ScenarioField = typeof SCENARIO_FIELDS[number]

export type ScenarioInput = Record<ScenarioField, number>

const WHOLE_NUMBER = /^(0|[1-9][0-9]*)$/

// Browser tests replace this with a throwing check. Production leaves it unset.
const EVALUATOR_HOOK = '__algoDojoEvaluate'

export function semanticKey(draft: StudioDraft): string {
  return JSON.stringify(projectSemantics(draft))
}

export function statusSummary(counts: StatusCounts): string {
  const gap = counts.Gap === 1 ? '1 gap' : `${counts.Gap} gaps`
  const discuss = counts.Discuss === 1 ? '1 to discuss' : `${counts.Discuss} to discuss`
  return `${gap}, ${counts['Needs detail']} needs detail, ${discuss}, ${counts.Met} met.`
}

export function openReview(draft: StudioDraft, rubricVersion: number): ReviewModel {
  return {
    semanticKey: semanticKey(draft),
    rubricVersion,
    semanticRevision: 1,
    nextId: 1,
    pendingId: null,
    report: null,
  }
}

export function applyDraft(model: ReviewModel, draft: StudioDraft, rubricVersion: number): ReviewModel {
  const key = semanticKey(draft)
  if (key === model.semanticKey && rubricVersion === model.rubricVersion) return model
  return {
    ...model,
    semanticKey: key,
    rubricVersion,
    semanticRevision: model.semanticRevision + 1,
  }
}

export function beginCheck(model: ReviewModel): {model: ReviewModel, request: CheckRequest} {
  const request = {
    id: model.nextId,
    semanticRevision: model.semanticRevision,
    semanticKey: model.semanticKey,
    rubricVersion: model.rubricVersion,
  }
  return {
    request,
    model: {...model, nextId: model.nextId + 1, pendingId: request.id},
  }
}

export function completeCheck(model: ReviewModel, request: CheckRequest, outcome: CheckOutcome): ReviewModel {
  if (request.id !== model.pendingId) return model
  if (request.semanticRevision !== model.semanticRevision) return model
  if (request.semanticKey !== model.semanticKey) return model
  if (request.rubricVersion !== model.rubricVersion) return model
  if (!outcome.ok) {
    return {
      ...model,
      pendingId: null,
      report: {
        phase: 'failed',
        semanticKey: request.semanticKey,
        rubricVersion: request.rubricVersion,
        semanticRevision: request.semanticRevision,
      },
    }
  }
  return {
    ...model,
    pendingId: null,
    report: {
      phase: 'ready',
      semanticKey: request.semanticKey,
      rubricVersion: request.rubricVersion,
      semanticRevision: request.semanticRevision,
      findings: outcome.findings,
      counts: outcome.counts,
      summary: outcome.summary,
    },
  }
}

export function reportCurrent(model: ReviewModel, draft: StudioDraft, rubricVersion: number): boolean {
  const report = model.report
  if (!report || report.phase !== 'ready') return false
  return report.semanticKey === semanticKey(draft)
    && report.rubricVersion === rubricVersion
    && report.semanticRevision === model.semanticRevision
}

export function reviewPhase(model: ReviewModel, draft: StudioDraft, rubricVersion: number): 'idle' | 'current' | 'stale' | 'failed' {
  if (!model.report) return 'idle'
  if (model.report.phase === 'failed') return 'failed'
  return reportCurrent(model, draft, rubricVersion) ? 'current' : 'stale'
}

export function focusStep(path: readonly string[], present: ReadonlySet<string>): string | null {
  for (let index = path.length - 1; index >= 0; index -= 1) {
    if (present.has(path[index])) return path[index]
  }
  return null
}

export function orderEvidence(
  draft: StudioDraft,
  evidence: {nodes: readonly string[], edges: readonly string[]},
): string[] {
  const present = new Set(draft.nodes.map(node => node.id))
  const evidenceNodes = evidence.nodes.filter(id => present.has(id))
  const edges = draft.edges.filter(edge =>
    evidence.edges.includes(edge.id) && present.has(edge.from) && present.has(edge.to))
  if (edges.length === 0) return evidenceNodes
  const next = new Map<string, string[]>()
  const incoming = new Set<string>()
  const seen = new Set<string>()
  for (const edge of edges) {
    const list = next.get(edge.from) ?? []
    list.push(edge.to)
    next.set(edge.from, list)
    incoming.add(edge.to)
    seen.add(edge.from)
    seen.add(edge.to)
  }
  const starts = [...seen].filter(id => !incoming.has(id)).sort()
  if (starts.length === 0) {
    const first = [...seen].sort()[0]
    if (first) starts.push(first)
  }
  const order: string[] = []
  const queued = new Set<string>()
  const queue = [...starts]
  for (const id of queue) queued.add(id)
  while (queue.length > 0) {
    const id = queue.shift()
    if (!id) break
    order.push(id)
    const children = [...(next.get(id) ?? [])].sort()
    for (const child of children) {
      if (queued.has(child)) continue
      queued.add(child)
      queue.push(child)
    }
  }
  for (const id of evidenceNodes) {
    if (!queued.has(id)) order.push(id)
  }
  return order
}

export function locateFinding(draft: StudioDraft, finding: LocatedFinding): EvidenceMark {
  const present = new Set(draft.nodes.map(node => node.id))
  const edgeIds = new Set(draft.edges.map(edge => edge.id))
  return {
    nodes: finding.evidenceIds.nodes.filter(id => present.has(id)),
    edges: finding.evidenceIds.edges.filter(id => edgeIds.has(id)),
    focusId: focusStep(finding.path, present),
    status: finding.status,
    label: `Evidence · ${finding.status}`,
  }
}

function isStatus(value: unknown): value is FindingStatus {
  return typeof value === 'string' && (STATUS_ORDER as readonly string[]).includes(value)
}

function stringList(value: unknown): string[] | null {
  if (!Array.isArray(value) || !value.every(item => typeof item === 'string')) return null
  return value
}

function emptyCounts(): StatusCounts {
  return {Gap: 0, 'Needs detail': 0, Discuss: 0, Met: 0}
}

function countsFrom(findings: LocatedFinding[]): StatusCounts {
  const counts = emptyCounts()
  for (const finding of findings) counts[finding.status] += 1
  return counts
}

function findingFrom(draft: StudioDraft, value: unknown, rubric: unknown): LocatedFinding | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  const evidence = record.evidenceIds
  if (!evidence || typeof evidence !== 'object') return null
  const evidenceRecord = evidence as Record<string, unknown>
  const nodes = stringList(evidenceRecord.nodes)
  const edges = stringList(evidenceRecord.edges)
  if (!isStatus(record.status) || typeof record.ruleId !== 'string' || !nodes || !edges) return null
  if (typeof record.explanation !== 'string' || typeof record.followUp !== 'string') return null
  return {
    ruleId: record.ruleId,
    status: record.status,
    requirement: requirementText(record.ruleId, rubric),
    explanation: record.explanation,
    followUp: record.followUp,
    evidenceIds: {nodes, edges},
    path: orderEvidence(draft, {nodes, edges}),
  }
}

export function readEvaluator(fallback: Evaluator): Evaluator {
  const injected = (globalThis as Record<string, unknown>)[EVALUATOR_HOOK]
  if (typeof injected !== 'function') return fallback
  return injected as Evaluator
}

export async function runStructuralCheck(
  draft: StudioDraft,
  rubric: unknown,
  evaluateGraph: Evaluator = evaluate,
): Promise<CheckOutcome> {
  let result: unknown
  try {
    result = await evaluateGraph(draft, rubric)
  } catch {
    return {ok: false}
  }
  if (!result || typeof result !== 'object') return {ok: false}
  const record = result as Record<string, unknown>
  if (record.ok !== true || !Array.isArray(record.findings)) return {ok: false}
  if ('grade' in record || 'score' in record) return {ok: false}
  const findings: LocatedFinding[] = []
  for (const item of record.findings) {
    const finding = findingFrom(draft, item, rubric)
    if (!finding) return {ok: false}
    findings.push(finding)
  }
  const counts = countsFrom(findings)
  return {ok: true, findings, counts, summary: statusSummary(counts)}
}

export function checkStructure(draft: StudioDraft, rubric: unknown = pilotRubric): Promise<CheckOutcome> {
  return runStructuralCheck(draft, rubric, readEvaluator(evaluate))
}

function wholeNumber(value: string): number | null {
  if (!WHOLE_NUMBER.test(value)) return null
  const number = Number(value)
  if (!Number.isSafeInteger(number)) return null
  return number
}

export function scenarioFromFields(fields: Record<ScenarioField, string>):
  | {ok: true, input: ScenarioInput}
  | {ok: false, pending: true}
  | {ok: false, pending: false} {
  const input = {} as ScenarioInput
  for (const field of SCENARIO_FIELDS) {
    const raw = fields[field].trim()
    if (!raw) return {ok: false, pending: true}
    const number = wholeNumber(raw)
    if (number === null) return {ok: false, pending: false}
    input[field] = number
  }
  return {ok: true, input}
}

export function runCapacity(input: ScenarioInput): CapacityComparison {
  const baseline = {
    recipients: input.recipients,
    windowSeconds: input.windowSeconds,
    providerRequestsPerSecond: input.providerRequestsPerSecond,
    reservedRequestsPerSecond: input.reservedRequestsPerSecond,
    requestsPerRecipient: input.requestsPerRecipient,
  }
  const alternative = {...baseline, windowSeconds: input.alternativeWindowSeconds}
  return compareCapacity(baseline, alternative) as CapacityComparison
}

export function capacityReady(side: CapacitySide): boolean {
  return side.ok === true && side.status !== 'pending' && typeof side.shortfall === 'number'
}
