const SLUG = /^[a-z0-9-]+$/

export type GuideText = {
  hints: readonly [string, string, string]
  followups: string
}

function sitePath(file: string): string {
  if (file.includes('..') || !/^(?:guide|media)\/[a-z0-9./-]+$/.test(file)) {
    throw new Error('unsafe course path')
  }
  const base = import.meta.env.BASE_URL || '/'
  return `${base.endsWith('/') ? base : `${base}/`}${file}`
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function readJson(file: string): Promise<unknown> {
  const response = await fetch(sitePath(file))
  if (!response.ok) throw new Error('missing course file')
  return response.json() as Promise<unknown>
}

const guides = new Map<string, Promise<GuideText>>()
const lessons = new Map<string, Promise<string>>()

export function loadGuide(slug: string): Promise<GuideText> {
  if (!SLUG.test(slug)) return Promise.reject(new Error('unsafe slug'))
  const cached = guides.get(slug)
  if (cached) return cached
  const pending = readJson(`guide/${slug}.json`).then(value => {
    if (!isRecord(value) || !Array.isArray(value.hints) || value.hints.length !== 3) {
      throw new Error('hint guide is incomplete')
    }
    if (value.hints.some(hint => typeof hint !== 'string') || typeof value.followups !== 'string') {
      throw new Error('hint guide is incomplete')
    }
    const hints = value.hints as [string, string, string]
    return {hints, followups: value.followups}
  }).catch(error => {
    guides.delete(slug)
    throw error
  })
  guides.set(slug, pending)
  return pending
}

export function loadKataLesson(slug: string) {
  if (!SLUG.test(slug)) return Promise.reject(new Error('unsafe lesson'))
  return loadMarkdown(`guide/${slug}.lesson.json`, `study:${slug}`)
}

export function loadWalkthrough(slug: string): Promise<string> {
  if (!SLUG.test(slug)) return Promise.reject(new Error('unsafe slug'))
  return loadMarkdown(`guide/${slug}.walkthrough.json`, `walk:${slug}`)
}

export function loadLesson(name: string): Promise<string> {
  if (!SLUG.test(name)) return Promise.reject(new Error('unsafe lesson'))
  return loadMarkdown(`guide/lessons/${name}.json`, `lesson:${name}`)
}

function loadMarkdown(file: string, key: string): Promise<string> {
  const cached = lessons.get(key)
  if (cached) return cached
  const pending = readJson(file).then(value => {
    if (!isRecord(value) || typeof value.markdown !== 'string') throw new Error('lesson is incomplete')
    return value.markdown
  }).catch(error => {
    lessons.delete(key)
    throw error
  })
  lessons.set(key, pending)
  return pending
}

export function lessonFromHash(hash: string): string | null {
  const match = /^#\/lessons\/([a-z0-9-]+)$/.exec(hash)
  return match ? match[1] : null
}

export function lessonTitle(source: string): string {
  const match = /^#{1,3}[ \t]+(.+)$/m.exec(source)
  return match ? match[1].trim() : 'Lesson'
}
