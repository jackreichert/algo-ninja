import {useState, type ReactNode, type ToggleEvent} from 'react'
import catalog from '../../generated.json'
import type {Language} from '../../session'

type Kata = typeof catalog[number]
type Pair = {input: string, expected: string}

const pairLine = /^(\S.*?) (==|is) (\S.*)$/

// One input and one expected value per line. Anything else stays a formatted block.
function examplePairs(source: string): Pair[] | null {
  const lines = source.replace(/\s+$/, '').split('\n')
  if (!lines.length || lines.every(line => line.trim() === '')) return null
  const rows: Pair[] = []
  for (const line of lines) {
    const match = pairLine.exec(line)
    if (!match) return null
    rows.push({input: match[1], expected: match[3]})
  }
  return rows
}

function cue(expected: string) {
  if (expected === 'True') return 'true'
  if (expected === 'False') return 'false'
  return undefined
}

function inline(text: string) {
  return text.split('`').map((part, index) => index % 2 ? <code key={index}>{part}</code> : part)
}

function prose(block: string, prefix: number) {
  return block.trim().split(/\n\n+/).map((paragraph, index) => {
    const key = `${prefix}-${index}`
    if (!paragraph) return null
    if (paragraph.startsWith('- ')) {
      return <ul key={key}>{paragraph.slice(2).split('\n- ').map((line, lineIndex) =>
        <li key={lineIndex}>{inline(line)}</li>)}</ul>
    }
    return <p key={key}>{inline(paragraph)}</p>
  })
}

function ExampleList({rows}: {rows: Pair[]}) {
  return <ul className="examples" aria-label="Examples">
    {rows.map((row, index) => <li key={index} className="pair">
      <code className="expr">{row.input}</code>
      <span className="expected">
        <span className="sr-only">Expected </span>
        <code data-cue={cue(row.expected)}>{row.expected}</code>
      </span>
    </li>)}
  </ul>
}

function blocks(text: string, mode: 'contract' | 'examples' | 'read', lang?: Language) {
  const parts = text.trim().split(/^```/m)
  const languages = parts.filter((_, index) => index % 2 === 1).map(part => part.split('\n')[0])
  return parts.map((block, index) => {
    if (index % 2 === 0) return prose(block, index)
    const [language, ...lines] = block.split('\n')
    const code = lines.join('\n').trimEnd()
    if (mode === 'contract' && ((language === 'python' && lang === 'js') || (language === 'javascript' && lang === 'py'))) {
      return null
    }
    if (mode === 'examples' && language === 'javascript' && lang === 'py') return null
    if (mode === 'examples' && language === 'python' && lang === 'js' && languages.includes('javascript')) return null
    const rows = mode === 'examples' ? examplePairs(code) : null
    const pythonOnJavaScript = language === 'python' && mode === 'examples' && lang === 'js'
    const unlabeledPython = language === 'python' && mode === 'read'
    return <div key={index}>
      {(pythonOnJavaScript || unlabeledPython) && <small className="notation">Python notation</small>}
      {rows ? <ExampleList rows={rows} /> : <pre aria-label={mode === 'examples' ? 'Formatted example' : undefined}>{code}</pre>}
    </div>
  })
}

function Interview({children}: {children: ReactNode}) {
  const [open, setOpen] = useState(false)
  return <details onToggle={(event: ToggleEvent<HTMLDetailsElement>) => setOpen(event.currentTarget.open)}>
    <summary role="button" aria-expanded={open}>In the interview</summary>
    {children}
  </details>
}

export function Prompt({kata, lang}: {kata: Kata, lang: Language}) {
  const [intro, ...sections] = kata.prompt.split(/^## /m)
  const body: ReactNode[] = [blocks(intro, 'contract', lang)]
  for (const section of sections) {
    const [heading, ...rest] = section.split('\n')
    const source = rest.join('\n')
    if (heading === 'In the interview') {
      body.push(<Interview key={heading}>{blocks(source, 'read')}</Interview>)
      continue
    }
    const mode = heading === 'Contract' ? 'contract' : heading === 'Examples' ? 'examples' : 'read'
    body.push(<div key={heading}><h2>{heading}</h2>{blocks(source, mode, lang)}</div>)
  }
  return <>{body}</>
}
