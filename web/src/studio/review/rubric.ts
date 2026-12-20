import rubricFile from '../../../../system-designs/16-notifications/rubric.json'
import {parseRubric} from '../../../studio-core/model/exercise.mjs'

const parsed = parseRubric(rubricFile)
if (!parsed.ok || parsed.rubric.exerciseId !== 'notifications') {
  throw new Error('The notifications rubric is not available.')
}

export const pilotRubric = rubricFile
export const pilotRubricVersion = parsed.rubric.rubricVersion

export function requirementText(ruleId: string, rubric: unknown = pilotRubric): string {
  const rules = rubric && typeof rubric === 'object' && Array.isArray((rubric as {rules?: unknown}).rules)
    ? (rubric as {rules: {id?: unknown, requirement?: unknown}[]}).rules
    : []
  const rule = rules.find(item => item.id === ruleId)
  return typeof rule?.requirement === 'string' ? rule.requirement : ''
}
