import {createContext, useContext} from 'react'

export const LineNavigation = createContext<((line: number) => void) | null>(null)

export function LineLink({line}: {line?: number}) {
  const navigate = useContext(LineNavigation)
  if (!line || !navigate) return null
  return <button type="button" className="diagnostic-line" onClick={() => navigate(line)}>
    Go to line {line}
  </button>
}
