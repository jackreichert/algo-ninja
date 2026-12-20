export type DesignRoute =
  | {kind: 'index'}
  | {kind: 'library'}
  | {kind: 'question', slug: string}
  | {kind: 'page', slug: string}
  | {kind: 'missing'}

export function designRoute(hash: string): DesignRoute {
  if (hash === '#/system-design') return {kind: 'index'}
  if (hash === '#/system-design/library') return {kind: 'library'}
  const page = /^#\/system-design\/page\/([a-z0-9-]+)$/.exec(hash)
  if (page) return {kind: 'page', slug: page[1]}
  const question = /^#\/system-design\/([a-z0-9-]+)$/.exec(hash)
  if (question) return {kind: 'question', slug: question[1]}
  return {kind: 'missing'}
}

// undefined: not an answer link. null: open the answer without scrolling.
export function answerAnchor(href: string): string | null | undefined {
  if (href === '#answer') return null
  const match = /^#answer\/([a-z0-9-]+)$/.exec(href)
  if (!match) return undefined
  return match[1]
}

export function withoutOpeningTitle(markdown: string): string {
  return markdown.replace(/^#[ \t]+[^\n]*\n+/, '')
}
