import {markdownSection} from '../session/sections'

export const CLARIFYING_QUESTIONS = [
  'Which messages expire?',
  'Who owns consent?',
  'Does delivery mean provider acceptance or receipt?',
  'Which kinds of duplicates are tolerable?',
] as const

export const TIMEOUT_SCENARIO = 'A provider times out after accepting some sends. A second vendor offers immediate capacity. Should you fail over the whole batch?'

export const DECISION_PROMPTS = [
  {id: 'retry', label: 'Which sends to retry?'},
  {id: 'stop', label: 'Who can stop the change?'},
  {id: 'evidence', label: 'What customer evidence matters?'},
] as const

export type DecisionPromptId = typeof DECISION_PROMPTS[number]['id']

export type DecisionAnswers = Record<DecisionPromptId, string>

export const REVIEW_DIMENSIONS = [
  {
    name: 'Scope',
    named: 'Names the happy path',
    demonstrated: 'Defines a measurable promise and negotiates a conflicting request',
  },
  {
    name: 'Economics',
    named: 'Estimates average traffic',
    demonstrated: 'Sizes peak and recovery, compares costs and names the displaced work',
  },
  {
    name: 'Correctness',
    named: 'Names a lock or retry',
    demonstrated: 'Walks through a race with exact stored states and a recovery test',
  },
  {
    name: 'Operations',
    named: 'Lists dashboards',
    demonstrated: 'Identifies a customer signal, a stop rule and a tested response',
  },
  {
    name: 'Evolution',
    named: 'Proposes a target architecture',
    demonstrated: 'Shows coexistence, migration, rollback limits and retirement',
  },
  {
    name: 'Leadership',
    named: 'Names stakeholders',
    demonstrated: 'Assigns decision rights and resolves a concrete disagreement',
  },
] as const

export const CLARIFYING_SECTION = 'Clarifying answers'
export const WORKED_SECTION = 'Decision review'

function sectionBody(source: string, title: string): string | null {
  const section = markdownSection(source, title)
  if (!section) return null
  const body = section.split('\n').slice(1).join('\n').trim()
  return body || null
}

export function clarifyingQuestions(markdown: string): readonly string[] {
  const body = sectionBody(markdown, 'Clarifying questions')
  if (!body) return CLARIFYING_QUESTIONS
  const found: string[] = []
  for (const line of body.split('\n')) {
    const match = /^\d+\.\s+(.+)$/.exec(line.trim())
    if (match) found.push(match[1])
  }
  return found.length > 0 ? found : CLARIFYING_QUESTIONS
}

export function decisionScenario(markdown: string): string {
  const body = sectionBody(markdown, 'Decision round')
  if (!body) return TIMEOUT_SCENARIO
  const paragraph = body.split(/\n\s*\n/)[0]?.replace(/\s+/g, ' ').trim() ?? ''
  return paragraph || TIMEOUT_SCENARIO
}

export function emptyAnswers(): DecisionAnswers {
  return {retry: '', stop: '', evidence: ''}
}

export function assumptionLines(assumptions: readonly string[]): string {
  return assumptions.join('\n')
}

export function assumptionsFromText(text: string): string[] {
  return text.split('\n').map(line => line.trim()).filter(line => line !== '')
}

export function scenarioReady(assumptions: readonly string[]): boolean {
  return assumptions.some(item => item.trim() !== '')
}

type Prompts = readonly {id: DecisionPromptId, label: string}[]

export function writeDecision(answers: DecisionAnswers, prompts: Prompts = DECISION_PROMPTS): string {
  const filled = prompts.some(prompt => answers[prompt.id].trim() !== '')
  if (!filled) return ''
  return prompts.map(prompt => {
    const body = answers[prompt.id].replace(/\s+$/g, '')
    return `${prompt.label}\n${body}`
  }).join('\n\n')
}

export function readDecision(decision: string, prompts: Prompts = DECISION_PROMPTS): {answers: DecisionAnswers, unmatched: string} {
  const answers = emptyAnswers()
  if (!decision) return {answers, unmatched: ''}
  if (!decision.startsWith(`${prompts[0].label}\n`)) {
    // Older saved decisions used the notification prompts for every exercise.
    if (prompts !== DECISION_PROMPTS) return readDecision(decision)
    return {answers, unmatched: decision}
  }
  for (let index = 0; index < prompts.length; index += 1) {
    const prompt = prompts[index]
    const marker = `${prompt.label}\n`
    const start = decision.indexOf(marker)
    if (start < 0) return {answers: emptyAnswers(), unmatched: decision}
    const from = start + marker.length
    const next = index + 1 < prompts.length
      ? decision.indexOf(`\n\n${prompts[index + 1].label}\n`, from)
      : decision.length
    if (next < 0) return {answers: emptyAnswers(), unmatched: decision}
    answers[prompt.id] = decision.slice(from, next)
  }
  return {answers, unmatched: ''}
}
