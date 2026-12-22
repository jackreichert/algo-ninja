import type {Archive} from './attempts'
import {validUtc, type Language, type LanguageMark} from './progress'

// Internal experiment. Callers project only these fields before analysis.
export type ArchiveOutcome = Readonly<Pick<Archive, 'kata' | 'lang' | 'at' | 'passed'>>
type PassDates = Readonly<Partial<Record<Language, Pick<LanguageMark, 'solvedAt'>>>>

export type SkillReview = {
  skill: string
  language: Language
  kataIds: string[]
  reason: 'archived-without-recorded-pass'
}

// Redo can archive an untested draft. A candidate is tentative evidence for
// review, never a count of failed tests. Empty output means insufficient evidence.
export function reviewSkills(
  language: Language,
  outcomes: readonly ArchiveOutcome[],
  marksById: ReadonlyMap<string, PassDates>,
  skillsById: ReadonlyMap<string, readonly string[]>,
  minimumKatas = 2,
): SkillReview[] {
  if (!Number.isSafeInteger(minimumKatas) || minimumKatas < 2) {
    throw new RangeError('Review requires at least two distinct katas')
  }

  const latest = new Map<string, {time: number, passed: boolean}>()
  for (const {kata, lang, at, passed} of outcomes) {
    if (lang !== language || !skillsById.has(kata) || !validUtc(at)) continue
    const time = Date.parse(at)
    const previous = latest.get(kata)
    // Archive timestamps can collide within a second. Prefer evidence of a
    // pass at the same instant regardless of the order of imported records.
    if (!previous || time > previous.time || (time === previous.time && passed)) {
      latest.set(kata, {time, passed})
    }
  }

  const support = new Map<string, string[]>()
  for (const [kata, outcome] of latest) {
    if (outcome.passed) continue
    // solvedAt survives Redo and later failed runs. Neither an open sheet
    // nor a lifetime solve count establishes when a recovery happened.
    const solvedAt = marksById.get(kata)?.[language]?.solvedAt
    if (solvedAt && validUtc(solvedAt) && Date.parse(solvedAt) >= outcome.time) continue
    for (const skill of new Set(skillsById.get(kata))) {
      if (!skill) continue
      const ids = support.get(skill) ?? []
      ids.push(kata)
      support.set(skill, ids)
    }
  }

  const candidates: SkillReview[] = []
  for (const skill of [...support.keys()].sort()) {
    const kataIds = support.get(skill)!
    if (kataIds.length >= minimumKatas) {
      candidates.push({skill, language, kataIds: kataIds.sort(), reason: 'archived-without-recorded-pass'})
    }
  }
  return candidates
}
