import {useEffect, useLayoutEffect, useRef, useState, type ReactNode, type CSSProperties} from 'react'

const preference = 'algo-ninja:output-height'
const initial = 167
const minimum = 96
const limit = () => Math.max(minimum, Math.floor(window.innerHeight * 0.65))

function savedHeight() {
  try {
    const value = Number(localStorage.getItem(preference))
    if (Number.isSafeInteger(value) && value >= minimum) return value
  } catch { /* Storage may be unavailable. */ }
  return initial
}

export function Tray({children}: {children: ReactNode}) {
  const [wanted, setWanted] = useState(savedHeight)
  const [maximum, setMaximum] = useState(limit)
  const height = Math.min(wanted, maximum)
  const handle = useRef<HTMLDivElement>(null)
  const drag = useRef<{id: number, y: number, start: number, bottom: number} | null>(null)

  useEffect(() => {
    const resize = () => setMaximum(limit())
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // In a stacked layout the editor may already be at its minimum height.
  // Keep the bottom of the output stationary as the page grows during a drag.
  useLayoutEffect(() => {
    const tray = handle.current?.parentElement
    if (!tray || !drag.current) return
    const shift = tray.getBoundingClientRect().bottom - drag.current.bottom
    if (Math.abs(shift) >= 1) {
      const expanded = tray.closest('.desk[data-expanded="true"]')
      if (expanded) expanded.scrollTop += shift
      else window.scrollBy(0, shift)
    }
  }, [height])

  function resize(value: number, save = true) {
    const next = Math.max(minimum, Math.min(maximum, Math.round(value)))
    setWanted(next)
    if (save) {
      try { localStorage.setItem(preference, String(next)) }
      catch { /* Resizing still works for this session. */ }
    }
  }

  return <div className="tray" style={{'--output-height': height + 'px'} as CSSProperties}>
    <div ref={handle} className="tray-divider" role="separator" tabIndex={0}
      aria-label="Resize console and results" aria-orientation="horizontal"
      aria-valuemin={minimum} aria-valuemax={maximum} aria-valuenow={height}
      aria-valuetext={height + ' pixels high'}
      title="Drag to resize · ↑ / ↓ to adjust · Double-click to reset"
      onPointerDown={event => {
        if (event.button !== 0 || !event.isPrimary || drag.current) return
        const node = event.currentTarget
        node.setPointerCapture(event.pointerId)
        drag.current = {id: event.pointerId, y: event.clientY, start: height,
          bottom: node.parentElement!.getBoundingClientRect().bottom}
      }}
      onPointerMove={event => {
        const d = drag.current
        if (d?.id === event.pointerId) resize(d.start + d.y - event.clientY, false)
      }}
      onPointerUp={event => {
        const d = drag.current
        if (d?.id !== event.pointerId) return
        drag.current = null
        resize(d.start + d.y - event.clientY)
      }}
      onLostPointerCapture={event => {
        const d = drag.current
        if (d?.id !== event.pointerId) return
        drag.current = null
        setWanted(d.start)
      }}
      onDoubleClick={() => resize(initial)}
      onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return
        const step = event.shiftKey ? 64 : 16
        switch (event.key) {
          case 'ArrowUp': resize(height + step); break
          case 'ArrowDown': resize(height - step); break
          case 'Home': resize(minimum); break
          case 'End': resize(maximum); break
          case 'Enter': resize(initial); break
          default: return
        }
        event.preventDefault()
      }} />
    {children}
  </div>
}
