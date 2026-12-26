// Kata pages, system design, and progress use the path. A lesson stays on its kata hash.
// An answer anchor stays a fragment on its question.
export function appBase(base = import.meta.env.BASE_URL): string {
  if (!base || base === '/') return ''
  return base.endsWith('/') ? base.slice(0, -1) : base
}

function stripSlash(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
}

export function kataPath(slug: string, base = appBase()): string {
  return `${base}/kata/${encodeURIComponent(slug)}`
}

export function kataSlugFromPath(pathname: string, base = appBase()): string | undefined {
  const prefix = `${base}/kata/`
  const path = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  if (!path.startsWith(prefix)) return undefined
  const slug = decodeURIComponent(path.slice(prefix.length))
  if (!slug || slug.includes('/')) return undefined
  return slug
}

export function systemDesignPath(rest = '', base = appBase()): string {
  const clean = rest.replace(/^\/+|\/+$/g, '')
  return clean ? `${base}/system-design/${clean}` : `${base}/system-design`
}

export function progressPath(base = appBase()): string {
  return `${base}/progress`
}

export function designRest(pathname: string): string | undefined {
  const match = /(?:^|\/)system-design(?=\/|$)(.*)$/.exec(stripSlash(pathname))
  if (!match) return undefined
  return match[1].replace(/^\//, '')
}

export function isProgressPath(pathname: string, base = appBase()): boolean {
  return stripSlash(pathname) === progressPath(base)
}

export type DesignRoute =
  | {kind: 'index'}
  | {kind: 'library'}
  | {kind: 'question', slug: string}
  | {kind: 'page', slug: string}
  | {kind: 'missing'}

export function designRoute(pathname: string): DesignRoute {
  const rest = designRest(pathname)
  if (rest === undefined) return {kind: 'missing'}
  if (rest === '') return {kind: 'index'}
  if (rest === 'library') return {kind: 'library'}
  const lesson = /^page\/(principles\/[a-z0-9-]+)$/.exec(rest)
  if (lesson) return {kind: 'page', slug: lesson[1]}
  const page = /^page\/([a-z0-9-]+)$/.exec(rest)
  if (page) return {kind: 'page', slug: page[1]}
  const question = /^([a-z0-9-]+)$/.exec(rest)
  if (question) return {kind: 'question', slug: question[1]}
  return {kind: 'missing'}
}

function legacyDesign(hash: string): string | undefined {
  if (hash === '#/system-design') return ''
  if (!hash.startsWith('#/system-design/')) return undefined
  return hash.slice('#/system-design/'.length).replace(/\/+$/, '')
}

function keptHash(hash: string): string {
  return /^#answer(?:\/[a-z0-9-]+)?$/.test(hash) ? hash : ''
}

// A legacy hash becomes the same path. An answer fragment on a question stays.
export function sectionAddress(
  pathname: string,
  hash: string,
  enabled: {systemDesign: boolean, progress: boolean},
  base = appBase(),
): string | undefined {
  const onDesign = designRest(pathname)
  if (onDesign !== undefined && enabled.systemDesign) return systemDesignPath(onDesign, base) + keptHash(hash)
  if (isProgressPath(pathname, base) && enabled.progress) return progressPath(base)
  const fromDesign = legacyDesign(hash)
  if (fromDesign !== undefined && enabled.systemDesign) return systemDesignPath(fromDesign, base)
  if (hash === '#/progress' && enabled.progress) return progressPath(base)
  return undefined
}

export function showKata(slug: string, replace = false) {
  const path = kataPath(slug)
  const pathname = location.pathname.length > 1 && location.pathname.endsWith('/')
    ? location.pathname.slice(0, -1)
    : location.pathname
  if (pathname === path && location.hash === '') return
  history[replace ? 'replaceState' : 'pushState'](null, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function followKata(event: {
  button: number
  metaKey: boolean
  ctrlKey: boolean
  shiftKey: boolean
  altKey: boolean
  preventDefault(): void
}, slug: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  showKata(slug)
}
