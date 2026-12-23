import {LANGUAGES, validUtc, type Language, type LanguageMark} from './progress'
import type {ArchiveOutcome} from './skillReview'

// Redo also archives untested sheets. A false pass bit alone cannot document
// a miss. Only an explicitly confirmed miss resets spacing.
type Outcome = ArchiveOutcome & {readonly confirmedMiss?: boolean}
type Dates = Partial<Record<Language, Pick<LanguageMark, 'solvedAt'>>>
type DueReview = {
  id: string
  language: Language
  due: string
  reason: 'spaced-review' | 'retry-after-miss'
}
const day = 86_400_000

export function dueReviews(
  now: Date,
  catalog: readonly string[],
  outcomes: readonly Outcome[],
  marks: ReadonlyMap<string, Dates>,
  intervals: readonly number[] = [1, 3, 7, 14],
): DueReview[] {
  if (!Number.isFinite(now.getTime())) throw new RangeError('Invalid review date')
  if (!intervals.length || intervals.some(days => !Number.isSafeInteger(days) || days < 1)) {
    throw new RangeError('Review intervals must be positive whole days')
  }
  const eligible = (at: string) => validUtc(at) && Date.parse(at) <= now.getTime()
  const history = new Map<string, Outcome[]>()
  for (const event of outcomes) {
    if ((!event.passed && !event.confirmedMiss) || !eligible(event.at)) continue
    const rows = history.get(event.kata) ?? []
    rows.push(event)
    history.set(event.kata, rows)
  }
  const due: DueReview[] = []
  for (const id of new Set(catalog)) {
    for (const language of LANGUAGES) {
      // Collapse imported duplicates. A pass wins exact timestamp ties.
      const events = new Map<number, boolean>()
      for (const event of history.get(id) ?? []) {
        if (event.lang !== language) continue
        const time = Date.parse(event.at)
        events.set(time, event.passed || events.get(time) === true)
      }
      const solvedAt = marks.get(id)?.[language]?.solvedAt
      if (solvedAt && eligible(solvedAt)) {
        const solved = Date.parse(solvedAt)
        // Redo retains the latest solve timestamp but records the later time
        // of archival. Prefer the actual solve day for that matching pass.
        let match = Infinity
        for (const [time, passed] of events) {
          if (passed && time >= solved) match = Math.min(match, time)
        }
        events.delete(match)
        events.set(solved, true)
      }
      let successes = 0
      let lastPassDay: number | undefined
      let lastDay = 0
      for (const [time, passed] of [...events].sort(([a], [b]) => a - b)) {
        lastDay = Math.floor(time / day)
        if (!passed) successes = 0
        else {
          if (lastPassDay !== lastDay || successes === 0) successes++
          lastPassDay = lastDay
        }
      }
      if (lastPassDay === undefined) continue
      const spacing = intervals[Math.min(intervals.length - 1, Math.max(0, successes - 1))]
      const scheduled = (lastDay + spacing) * day
      if (scheduled <= now.getTime()) {
        due.push({id, language, due:new Date(scheduled).toISOString().slice(0, 10),
          reason:successes ? 'spaced-review' : 'retry-after-miss'})
      }
    }
  }
  return due.sort((a,b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id) || a.language.localeCompare(b.language))
}
