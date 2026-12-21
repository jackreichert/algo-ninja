import type {DraftBar} from './useDrafts'

export function SaveBar({
  label,
  state,
  alert,
  rubricNote,
  kept,
  canRetry,
  hasNewer,
  hasStoredBackup,
  onDownload,
  onDownloadKept,
  onDownloadNewer,
  onDownloadStored,
  onRetry,
  onImport,
}: DraftBar) {
  const counts = {conflict: 0, rubric: 0}
  return <div className="studio-savebar">
    <p className="studio-save" data-save={state} aria-live="polite">{label}</p>
    <button type="button" onClick={onDownload}>Download draft</button>
    {canRetry ? <button type="button" onClick={onRetry}>Try saving again</button> : null}
    {hasNewer ? <button type="button" onClick={onDownloadNewer}>Download saved revision</button> : null}
    {hasStoredBackup ? <button type="button" onClick={onDownloadStored}>Download stored backup</button> : null}
    {kept.map(item => {
      counts[item.kind] += 1
      const name = `Download kept ${item.kind} ${counts[item.kind]}`
      return <button key={item.id} type="button" onClick={() => onDownloadKept(item.id)}>{name}</button>
    })}
    <label className="studio-restore">Restore backup
      <input type="file" accept="application/json,.json" onChange={onImport} />
    </label>
    {rubricNote ? <p className="studio-rubric">{rubricNote}</p> : null}
    {alert ? <p className="studio-alert" role="alert">{alert}</p> : null}
  </div>
}
