import {sheetStatus, type Language, type LanguageMark} from './progress'

type PublicKata = {id: string, slug: string, title: string, difficulty: string, minutes: number}

export function accomplishments(
  catalog: readonly PublicKata[],
  mark: (id: string, language: Language) => LanguageMark | undefined,
) {
  const totals = {total: catalog.length, js: 0, py: 0, either: 0, both: 0}
  const rows = catalog.map(({id, slug, title, difficulty, minutes}) => {
    const js = sheetStatus(mark(id, 'js'))
    const py = sheetStatus(mark(id, 'py'))
    if (js === 'solved') totals.js++
    if (py === 'solved') totals.py++
    if (js === 'solved' || py === 'solved') totals.either++
    if (js === 'solved' && py === 'solved') totals.both++
    return {id, slug, title, difficulty, minutes, js, py}
  })
  return {rows, totals}
}
