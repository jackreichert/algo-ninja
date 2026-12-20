import {
  parseDraft,
  projectSemantics,
  type StudioDraft,
} from '../../../studio-core/model/draft.mjs'

// A quoted label still treats %%, quotes, and line breaks as syntax.
// Encode them so the label stays one string and cannot add a statement.
const ENCODED: Record<string, string> = {
  '"': '#quot;',
  '#': '#35;',
  '%': '#37;',
  '&': '#amp;',
  '<': '#lt;',
  '>': '#gt;',
  '`': '#96;',
  '\n': '#10;',
  '\r': '#13;',
}

function escapeLabel(text: string): string {
  // Mermaid rejects an empty quoted label. A zero-width space keeps the node blank.
  if (text === '') return '#8203;'
  let encoded = ''
  for (const character of text) {
    const named = ENCODED[character]
    if (named) {
      encoded += named
      continue
    }
    const code = character.codePointAt(0) ?? 0
    if (code < 32 || code === 127 || code === 0x2028 || code === 0x2029) {
      encoded += `#${code};`
      continue
    }
    encoded += character
  }
  return encoded
}

function diagramId(index: number): string {
  return `n${index + 1}`
}

export function exportMermaid(document: StudioDraft): string {
  const parsed = parseDraft(document)
  if (!parsed.ok) throw new Error(parsed.errors.map(error => error.message).join(' '))
  const semantics = projectSemantics(parsed.document)
  const labels = new Map(parsed.document.nodes.map(node => [node.id, node.label]))
  const ids = new Map(semantics.nodes.map((node, index) => [node.id, diagramId(index)]))
  const lines = ['flowchart LR']
  for (const node of semantics.nodes) {
    const label = labels.get(node.id)
    const id = ids.get(node.id)
    if (label === undefined || !id) throw new Error(`Component "${node.id}" is not on the graph.`)
    lines.push(`  ${id}["${escapeLabel(label)}"]`)
  }
  for (const edge of semantics.edges) {
    const from = ids.get(edge.from)
    const to = ids.get(edge.to)
    if (!from || !to) throw new Error(`Connection "${edge.id}" points at a missing component.`)
    lines.push(`  ${from} -->|${edge.operation}| ${to}`)
  }
  return `${lines.join('\n')}\n`
}
