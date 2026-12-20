import {useEffect, useRef} from 'react'

export function OperationDialog({
  from,
  to,
  operations,
  onChoose,
  onCancel,
}: {
  from: string
  to: string
  operations: string[]
  onChoose: (operation: string) => void
  onCancel: () => void
}) {
  const dialog = useRef<HTMLDivElement>(null)
  const cancel = useRef(onCancel)
  cancel.current = onCancel
  useEffect(() => {
    const opener = document.activeElement
    dialog.current?.querySelector('button')?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      cancel.current()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  return <div className="studio-backdrop" onMouseDown={() => cancel.current()}>
    <div
      ref={dialog}
      className="studio-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="Choose operation"
      tabIndex={-1}
      onMouseDown={event => event.stopPropagation()}
    >
      <h2>Choose operation</h2>
      <p>Connect {from} to {to}.</p>
      {operations.length === 0
        ? <p>No operation is allowed between these components.</p>
        : <div className="studio-actions">
          {operations.map(operation => <button key={operation} type="button" onClick={() => onChoose(operation)}>
            {operation}
          </button>)}
        </div>}
      <button type="button" onClick={() => cancel.current()}>Cancel</button>
    </div>
  </div>
}
