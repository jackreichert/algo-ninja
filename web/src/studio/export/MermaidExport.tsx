import {useEffect, useRef, useState} from 'react'
import type {StudioDraft} from '../../../studio-core/model/draft.mjs'
import {downloadText} from '../drafts/download'
import {exportMermaid} from './mermaid'

export function MermaidExport({draft}: {draft: StudioDraft}) {
  const [selectable, setSelectable] = useState(false)
  const [notice, setNotice] = useState('')
  const area = useRef<HTMLTextAreaElement>(null)
  const text = exportMermaid(draft)

  useEffect(() => {
    if (!selectable) return
    const node = area.current
    node?.focus()
    node?.select()
  }, [selectable])

  async function copy() {
    try {
      const clipboard = navigator.clipboard
      if (!clipboard || typeof clipboard.writeText !== 'function') {
        throw new Error('Clipboard is unavailable.')
      }
      await clipboard.writeText(text)
      setSelectable(false)
      setNotice('Copied the diagram text.')
    } catch {
      setNotice('Clipboard is unavailable. Select the diagram text.')
      setSelectable(true)
    }
  }

  return <section className="studio-mermaid" aria-label="Diagram text">
    <p>This diagram is shareable text, not the lossless backup. Geometry and configuration stay in the JSON backup.</p>
    <button type="button" onClick={() => void copy()}>Copy Mermaid</button>
    <button type="button" onClick={() => downloadText(`${draft.exerciseId}-diagram.txt`, text)}>Download Mermaid</button>
    {notice ? <p role="status">{notice}</p> : null}
    {selectable ? <textarea ref={area} readOnly value={text} aria-label="Mermaid diagram text" /> : null}
  </section>
}
