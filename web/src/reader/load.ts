const SLUG = /^[a-z0-9-]+$/
const FILE = /^system-designs\/(?:index\.json|(?:questions|answers|pages)\/[a-z0-9-]+\.json)$/

export type DesignQuestion = {slug: string, title: string, excerpt: string}
export type DesignPage = {slug: string, title: string}
export type DesignIndex = {questions: DesignQuestion[], pages: DesignPage[]}

function sitePath(file: string): string {
  if (!FILE.test(file)) throw new Error('unsafe design path')
  const base = import.meta.env.BASE_URL || '/'
  return `${base.endsWith('/') ? base : `${base}/`}${file}`
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function readJson(file: string): Promise<unknown> {
  const response = await fetch(sitePath(file))
  if (!response.ok) throw new Error('missing design file')
  return response.json() as Promise<unknown>
}

function readQuestion(value: unknown): DesignQuestion {
  if (!isRecord(value) || typeof value.slug !== 'string' || !SLUG.test(value.slug)) {
    throw new Error('design index is incomplete')
  }
  if (typeof value.title !== 'string' || value.title.trim() === '') throw new Error('design index is incomplete')
  if (typeof value.excerpt !== 'string' || value.excerpt.trim() === '') throw new Error('design index is incomplete')
  return {slug: value.slug, title: value.title, excerpt: value.excerpt}
}

function readPage(value: unknown): DesignPage {
  if (!isRecord(value) || typeof value.slug !== 'string' || !SLUG.test(value.slug)) {
    throw new Error('design index is incomplete')
  }
  if (typeof value.title !== 'string' || value.title.trim() === '') throw new Error('design index is incomplete')
  return {slug: value.slug, title: value.title}
}

export function readIndex(value: unknown): DesignIndex {
  if (!isRecord(value) || !Array.isArray(value.questions) || !Array.isArray(value.pages)) {
    throw new Error('design index is incomplete')
  }
  return {
    questions: value.questions.map(readQuestion),
    pages: value.pages.map(readPage),
  }
}

let indexCache: Promise<DesignIndex> | null = null
const textCache = new Map<string, Promise<string>>()

export function loadIndex(): Promise<DesignIndex> {
  if (!indexCache) {
    indexCache = readJson('system-designs/index.json').then(readIndex).catch(error => {
      indexCache = null
      throw error
    })
  }
  return indexCache
}

function loadText(file: string): Promise<string> {
  const cached = textCache.get(file)
  if (cached) return cached
  const pending = readJson(file).then(value => {
    if (!isRecord(value) || typeof value.markdown !== 'string') throw new Error('design text is incomplete')
    return value.markdown
  }).catch(error => {
    textCache.delete(file)
    throw error
  })
  textCache.set(file, pending)
  return pending
}

export function loadQuestion(slug: string): Promise<string> {
  if (!SLUG.test(slug)) return Promise.reject(new Error('unsafe slug'))
  return loadText(`system-designs/questions/${slug}.json`)
}

export function loadAnswer(slug: string): Promise<string> {
  if (!SLUG.test(slug)) return Promise.reject(new Error('unsafe slug'))
  return loadText(`system-designs/answers/${slug}.json`)
}

export function loadPage(slug: string): Promise<string> {
  if (!SLUG.test(slug)) return Promise.reject(new Error('unsafe slug'))
  return loadText(`system-designs/pages/${slug}.json`)
}
