import type {Language} from '../progress'

export type SheetOutcome = 'passed' | 'failed' | 'incomplete'

export type SheetResult = {
  kata_id: string
  outcome: SheetOutcome
}

export type DrillSession = {
  kata_ids: string[]
  started_at: string
  budget_minutes: number | null
  timed: boolean
  lang: Language
}

export type DrillRound = {
  kata_ids: string[]
  started_at: string
  elapsed_minutes: number
  budget_minutes: number | null
  timed: boolean
  lang: Language
  results: SheetResult[]
}

export type ClockAnomaly = {
  at: string
  kind: 'backward'
  elapsed_minutes: number
}

export type DrillRecord = {
  session: DrillSession | null
  rounds: DrillRound[]
  anomalies: ClockAnomaly[]
}

export function hasDrill(drill: DrillRecord | undefined): boolean {
  if (!drill) return false
  return drill.session !== null || drill.rounds.length > 0 || drill.anomalies.length > 0
}
