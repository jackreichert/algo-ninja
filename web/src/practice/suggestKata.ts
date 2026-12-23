import {sheetStatus, type Language, type LanguageMark} from './progress'
import type {SkillReview} from './skillReview'

type Request = {
  active: string
  language: Language
  catalog: readonly string[]
  ladders: Readonly<Record<string, readonly string[]>>
  skills: ReadonlyMap<string, readonly string[]>
  reviews: readonly SkillReview[]
  mark: (id: string, language: Language) => LanguageMark | undefined
}

type Suggestion = {
  id: string
  ladder: string
  direction: 'review' | 'advance'
  evidence: SkillReview[]
  reason: string
}

// Mirror dojo.ladders.options after excluding retired IDs. Only a shared
// skill with review evidence can override normal forward progression.
export function suggestKata({active, language, catalog, ladders, skills, reviews, mark}: Request): Suggestion | null {
  const order = new Map(catalog.map((id, index) => [id, index]))
  if (!order.has(active)) return null
  const relevant = reviews.filter(item =>
    item.language === language && skills.get(active)?.includes(item.skill))
    .sort((a, b) => a.skill.localeCompare(b.skill))
  const choices: Suggestion[] = []
  for (const ladder of Object.keys(ladders).sort()) {
    const path = ladders[ladder].filter(id => order.has(id))
    const index = path.indexOf(active)
    if (index < 0) continue
    const previous = path[index - 1]
    const evidence = relevant.filter(item => skills.get(previous)?.includes(item.skill))
    if (previous && evidence.length) {
      choices.push({id: previous, ladder, direction: 'review', evidence,
        reason: 'Revisit the previous step. Several archived attempts used a shared skill without a recorded pass.'})
      continue
    }
    const next = path.slice(index + 1).find(id => id !== active && sheetStatus(mark(id, language)) === 'open')
    if (next) choices.push({id: next, ladder, direction: 'advance', evidence: [],
      reason: 'This is the next open step on this path in your selected language.'})
  }
  // Stable sort preserves alphabetical ladder order for identical targets.
  choices.sort((a, b) => b.evidence.length - a.evidence.length ||
    order.get(a.id)! - order.get(b.id)! || a.id.localeCompare(b.id))
  return choices[0] ?? null
}
