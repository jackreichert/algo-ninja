import {useEffect, useState} from 'react'
import {downloadJson} from '../drafts/download'
import {exportHistory, historyFor, maxBackupBytes, parseHistory, type Completion} from './history'
import {statusSummary, type ReviewReport} from './session'

export function History({exerciseId, rubricVersion, report}: {
  exerciseId: string
  rubricVersion: number
  report: ReviewReport | null
}) {
  const [rows, setRows] = useState<Completion[]>([])
  const [busy, setBusy] = useState(true)
  const [notice, setNotice] = useState('')
  const [saved, setSaved] = useState<ReviewReport | null>(null)

  useEffect(() => {
    historyFor(exerciseId).then(setRows, () => setNotice('Could not read local history.'))
      .finally(() => setBusy(false))
  }, [exerciseId])

  async function update(action: 'save' | 'clear' | File) {
    if (busy) return
    setBusy(true)
    setNotice('')
    try {
      if (action === 'clear') {
        if (!window.confirm('Delete all local attempts for this exercise? Your draft will stay.')) return
        setRows(await historyFor(exerciseId, 'clear'))
        setSaved(null)
        setNotice('History cleared.')
      } else if (action === 'save') {
        if (report?.phase !== 'ready' || saved === report) return
        const row = {id: crypto.randomUUID(), at: new Date().toISOString(), rubricVersion, counts: report.counts}
        setRows(await historyFor(exerciseId, [row]))
        setSaved(report)
        setNotice('Attempt recorded locally.')
      } else {
        if (action.size > maxBackupBytes) throw new Error('File too large')
        const imported = parseHistory(exerciseId, await action.text())
        setRows(await historyFor(exerciseId, imported))
        setNotice('History restored.')
      }
    } catch {
      setNotice('History unchanged. Check the backup file and available browser storage.')
    } finally {
      setBusy(false)
    }
  }

  return <section className="studio-history" aria-label="Attempt history">
    <h2>Attempt history</h2>
    <p>Check a nonempty design, then finish the attempt. This saves a local review summary, even if gaps remain.</p>
    <button type="button" disabled={busy || !report || saved === report} onClick={() => update('save')}>
      Finish attempt
    </button>
    <p aria-live="polite">{notice}</p>
    <details>
      <summary>Local attempts ({rows.length})</summary>
      {rows.length > 0 && <button type="button" disabled={busy}
        onClick={() => downloadJson(exerciseId + '-history.json', exportHistory(exerciseId, rows))}>
        Download history
      </button>}
      <label className="studio-restore">Restore history
        <input type="file" accept="application/json,.json" disabled={busy} onChange={event => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) void update(file)
        }} />
      </label>
      {rows.length > 0 && <button type="button" disabled={busy} onClick={() => update('clear')}>Clear history</button>}
      <ol>{rows.map(row => <li key={row.id}>
        <time dateTime={row.at}>{new Date(row.at).toLocaleString()}</time>
        <p>Rubric v{row.rubricVersion} {row.rubricVersion === rubricVersion ? '(current)' : '(different version)'}</p>
        <p>{statusSummary(row.counts)}</p>
      </li>)}</ol>
    </details>
  </section>
}
