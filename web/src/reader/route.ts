export type {DesignRoute} from '../route'
export {designRoute} from '../route'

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
