import {archiveFileName, attemptLabel, copiesBefore, type Archive} from '../../practice/attempts'

function download(name: string, source: string) {
  const blob = new Blob([source], {type: 'text/plain'})
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

export function Archives({items}: {items: readonly Archive[]}) {
  if (items.length === 0) return null
  return <section className="archives" aria-label="Archived attempts">
    <p className="archive-label">Archived attempts</p>
    <ol>
      {items.map((item, index) => <li key={`${item.at}-${index}`}>
        <span>{attemptLabel(item, index + 1)}</span>
        <button
          type="button"
          onClick={() => download(archiveFileName(item, copiesBefore(items, index)), item.source)}>
          Download attempt {index + 1}
        </button>
        <details>
          <summary>Inspect</summary>
          <pre>{item.source}</pre>
        </details>
      </li>)}
    </ol>
  </section>
}
