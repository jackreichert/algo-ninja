// Kata pages use the path so a shared link has no hash. Other sections stay on the hash.
export function appBase(base = import.meta.env.BASE_URL): string {
  if (!base || base === '/') return ''
  return base.endsWith('/') ? base.slice(0, -1) : base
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
