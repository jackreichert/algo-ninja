import {useEffect, useState} from 'react'
import {blankDraft, parseDraft, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {loadReferenceDesign} from '../course/bundles'
import {exportMermaid} from '../export/mermaid'

type DiagramView = {
  mermaid: string
  count: number
  nodes: {id: string, label: string, type: string}[]
  edges: {id: string, operation: string, from: string, to: string}[]
}

function referenceDiagram(file: unknown, exerciseId: string): DiagramView | null {
  if (!file || typeof file !== 'object') return null
  const record = file as {nodes?: unknown, edges?: unknown}
  if (!Array.isArray(record.nodes) || !Array.isArray(record.edges)) return null
  const base = blankDraft(exerciseId)
  const parsed = parseDraft({
    ...base,
    nodes: record.nodes,
    edges: record.edges,
    assumptions: [],
    decision: '',
  })
  if (!parsed.ok) return null
  const document: StudioDraft = parsed.document
  const labels = new Map(document.nodes.map(node => [node.id, node.label]))
  try {
    return {
      mermaid: exportMermaid(document),
      count: document.nodes.length,
      nodes: document.nodes.map(node => ({id: node.id, label: node.label, type: node.type})),
      edges: document.edges.map(edge => ({
        id: edge.id,
        operation: edge.operation,
        from: labels.get(edge.from) ?? edge.from,
        to: labels.get(edge.to) ?? edge.to,
      })),
    }
  } catch {
    return null
  }
}

export function ReferenceDiagram({slug, exerciseId}: {slug: string, exerciseId: string}) {
  const [diagram, setDiagram] = useState<DiagramView | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true
    loadReferenceDesign(slug).then(file => {
      if (!live) return
      const built = referenceDiagram(file, exerciseId)
      if (!built) setError('The reference diagram could not be opened.')
      else setDiagram(built)
    }, () => {
      if (live) setError('The reference diagram could not be opened.')
    })
    return () => { live = false }
  }, [exerciseId, slug])

  return <section aria-label="Reference diagram" data-reference="open" data-nodes={diagram?.count ?? 0}>
    <h3>Reference diagram</h3>
    <p>Read only. This does not replace your drawing.</p>
    {error ? <p role="alert">{error}</p> : null}
    {diagram ? <>
      <textarea readOnly aria-label="Reference diagram text" value={diagram.mermaid} />
      <ol aria-label="Reference components">
        {diagram.nodes.map(node => <li key={node.id}>{node.label} ({node.type})</li>)}
      </ol>
      <ul aria-label="Reference connections">
        {diagram.edges.map(edge => <li key={edge.id}>{edge.operation} from {edge.from} to {edge.to}</li>)}
      </ul>
    </> : error ? null : <p>Loading.</p>}
  </section>
}
