import {useEffect, useId, useState} from 'react'
import {blankDraft, parseDraft, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {loadReferenceDesign} from '../course/bundles'
import {exportMermaid} from '../export/mermaid'

type DiagramView = {
  mermaid: string
  document: StudioDraft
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
      document,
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

function Topology({draft, title}: {draft: StudioDraft, title: string}) {
  const marker = useId()
  const rows = new Map(draft.nodes.map((node, i) => [node.id, 26 + i * 54]))
  const width = 210 + draft.edges.length * 16
  return <figure style={{margin: 0, minWidth: 0}}>
    <figcaption>{title}</figcaption>
    {!draft.nodes.length ? <p>No components yet.</p> :
      <div style={{overflow: 'auto', maxHeight: 420}} tabIndex={0}>
        <svg role="img" aria-label={title} width={width} height={draft.nodes.length * 54}>
          <defs><marker id={marker} markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6Z" fill="currentColor" />
          </marker></defs>
          {draft.nodes.map(node => <g key={node.id} transform={`translate(1 ${rows.get(node.id)})`}>
            <title>{node.label} ({node.type})</title>
            <rect x="0" y="-20" rx="7" width="172" height="40" stroke="currentColor" fill="none" />
            <text x="8" y="4" fontSize="12" fill="currentColor">
              {node.label.length > 21 ? node.label.slice(0, 20) + '…' : node.label}
            </text>
          </g>)}
          {draft.edges.map((edge, i) => {
            const start = rows.get(edge.from)
            const end = rows.get(edge.to)
            if (start === undefined || end === undefined) return null
            const lane = 198 + i * 16
            return <g key={edge.id}>
              <title>{edge.operation}</title>
              <path d={`M174 ${start - 8} H${lane} V${end + 8} H174`}
                fill="none" stroke="currentColor" strokeWidth="1.5" markerEnd={`url(#${marker})`} />
              <circle cx={lane} cy={start - 8} r="3" fill="currentColor" />
            </g>
          })}
        </svg>
      </div>}
  </figure>
}

export function ReferenceDiagram({slug, exerciseId, draft}: {slug: string, exerciseId: string, draft: StudioDraft}) {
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
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 12}}>
        <Topology draft={draft} title="Your design" />
        <Topology draft={diagram.document} title="Reference design" />
      </div>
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
