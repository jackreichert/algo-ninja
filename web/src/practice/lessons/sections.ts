// Match dojo/practice.py split_hints and extract_followups, including
// duplicate section numbers: the later body replaces the earlier one.

const SLUG = /^[a-z0-9-]+$/

export class CourseExtractError extends Error {}

export function splitHints(text: string): [string, string, string] {
  const parts = text.split(/^(?:##\s+)(\d+)\s*$/m)
  if (parts.length % 2 !== 1) throw new CourseExtractError('hints are malformed')
  const numbered = new Map<number, string>()
  for (let index = 1; index < parts.length; index += 2) {
    numbered.set(Number(parts[index]), parts[index + 1].trim())
  }
  const keys = [...numbered.keys()].sort((left, right) => left - right)
  if (keys.length !== 3 || keys[0] !== 1 || keys[1] !== 2 || keys[2] !== 3) {
    throw new CourseExtractError('hints need sections 1, 2, and 3')
  }
  return [numbered.get(1) ?? '', numbered.get(2) ?? '', numbered.get(3) ?? '']
}

export function extractFollowups(text: string): string {
  const match = /^## Follow-ups\s*$/m.exec(text)
  if (!match || match.index === undefined) return ''
  const rest = text.slice(match.index + match[0].length)
  const next = /^## /m.exec(rest)
  const body = next && next.index !== undefined ? rest.slice(0, next.index) : rest
  return body.trim()
}

export function rewriteCourseMarkdown(markdown: string, slug: string, lessons: ReadonlySet<string>): string {
  if (!SLUG.test(slug)) throw new CourseExtractError('unsafe slug')
  return markdown.replace(/(!?\[[^\]]*\]\()([^)\s]+)(\))/g, (whole, open: string, url: string, close: string) => {
    if (url === 'sort.gif' || url === './sort.gif') return `${open}media/${slug}/sort.gif${close}`
    const nested = /^(?:\.\.\/)*lessons\/([a-z0-9-]+)\.md$/.exec(url)
    const local = nested ?? /^([a-z0-9-]+)\.md$/.exec(url)
    if (local && lessons.has(local[1])) return `${open}#/lessons/${local[1]}${close}`
    return whole
  })
}

export type KataSource = {slug: string, hints: string, walkthrough: string, study?: string}

export function extractCourse(input: {lessons: Record<string, string>, katas: KataSource[]}) {
  const names = new Set(Object.keys(input.lessons))
  for (const name of names) {
    if (!SLUG.test(name)) throw new CourseExtractError('unsafe lesson name')
  }
  const lessons: Record<string, string> = {}
  for (const name of [...names].sort()) {
    lessons[name] = rewriteCourseMarkdown(input.lessons[name] ?? '', name, names)
  }
  const katas = input.katas.map(kata => {
    const followups = extractFollowups(kata.walkthrough)
    return {
      slug: kata.slug,
      hints: splitHints(kata.hints),
      followups,
      followupsMarkdown: rewriteCourseMarkdown(followups, kata.slug, names),
      study: rewriteCourseMarkdown(kata.study ?? "", kata.slug, names),
      lesson: rewriteCourseMarkdown(kata.walkthrough, kata.slug, names),
    }
  })
  return {lessons, katas}
}
