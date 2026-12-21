import type {Language} from '../progress'
import {outcomeFromUpdate} from './session'
import type {SheetOutcome, SheetResult} from './types'

export type GradeSheet = {
  kata_id: string
  lang: Language
  source: string
  suite: {tests: string, ids: string[]}
}

export type GradeRun = (
  suite: {tests: string, ids: string[]},
  lang: Language,
  source: string,
  onPhase: (phase: string) => void,
) => () => void

function gradeOne(sheet: GradeSheet, runSheet: GradeRun, hold?: {stop: (() => void) | null}): Promise<SheetOutcome> {
  return new Promise(resolve => {
    let settled = false
    const finish = (phase: string) => {
      const outcome = outcomeFromUpdate(phase)
      if (!outcome || settled) return
      settled = true
      resolve(outcome)
    }
    const stop = runSheet(sheet.suite, sheet.lang, sheet.source, finish)
    if (hold) hold.stop = settled ? null : stop
  })
}

// Grades each sheet through the injected runner. This function has no progress
// store: a timeout or stop is incomplete and ends the remaining sheets the same way.
export async function collectGrades(
  sheets: readonly GradeSheet[],
  runSheet: GradeRun,
  hold?: {stop: (() => void) | null},
  onSheet?: (kataId: string) => void,
): Promise<SheetResult[]> {
  const results: SheetResult[] = []
  for (const sheet of sheets) {
    onSheet?.(sheet.kata_id)
    const outcome = await gradeOne(sheet, runSheet, hold)
    results.push({kata_id: sheet.kata_id, outcome})
    if (outcome === 'incomplete') break
  }
  const finished = new Set(results.map(item => item.kata_id))
  for (const sheet of sheets) {
    if (!finished.has(sheet.kata_id)) results.push({kata_id: sheet.kata_id, outcome: 'incomplete'})
  }
  if (hold) hold.stop = null
  return results
}
