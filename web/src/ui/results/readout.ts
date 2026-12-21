import type {Language} from '../../session'

const pairLine = /^(\S.*?) (==|is) (\S.*)$/

export type PublishedCase = {input?: string, expected?: string, prose?: boolean, testName?: string}
export type FailureParts = {actual?: string, expected?: string, diagnostic: string}

function pairs(code: string): {input: string, expected: string}[] | null {
  const lines = code.replace(/\s+$/, '').split('\n').filter(line => line.trim() !== '')
  if (!lines.length) return null
  const rows: {input: string, expected: string}[] = []
  for (const line of lines) {
    const match = pairLine.exec(line)
    if (!match) return null
    rows.push({input: match[1], expected: match[3]})
  }
  return rows
}

// Published prompt examples only. Hidden tests stay in the result list.
export function publishedCases(prompt: string, lang: Language, literals?: PublishedCase[]): PublishedCase[] {
  // The adapters attach indices in this same public catalog order.
  if (literals?.length) return literals
  const section = prompt.split(/^## /m).find(part => part.startsWith('Examples\n') || part === 'Examples')
  if (!section) return []
  const parts = section.replace(/^Examples\n?/, '').split(/^```/m)
  const languages = parts.filter((_, index) => index % 2 === 1).map(part => part.split('\n')[0].trim())
  const cases: PublishedCase[] = []
  const prose: string[] = []
  parts.forEach((block, index) => {
    if (index % 2 === 0) {
      const text = block.trim()
      if (text) prose.push(text)
      return
    }
    const [language, ...lines] = block.split('\n')
    const name = language.trim()
    if (name === 'javascript' && lang === 'py') return
    if (name === 'python' && lang === 'js' && languages.includes('javascript')) return
    const code = lines.join('\n').replace(/\s+$/, '').trim()
    const rows = pairs(code)
    if (rows) {
      cases.push(...rows)
      return
    }
    // Keep the prompt's own prose and diagrams as the only copy. A second copy
    // makes page-wide text queries match twice.
    if (code) cases.push({prose: true})
  })
  if (cases.length) return cases
  if (prose.length) return [{prose: true}]
  return []
}

function comparison(line: string): {actual: string, expected: string} | null {
  const js = /^Error: Assertion failed for (.+)$/.exec(line)
  if (js) {
    const gap = js[1].indexOf(' ')
    // preview() joins the two values with one space. More spaces stay in the diagnostic.
    if (gap > 0 && js[1].lastIndexOf(' ') === gap) {
      return {actual: js[1].slice(0, gap), expected: js[1].slice(gap + 1)}
    }
    return null
  }
  const py = /^(?:Assertion failed:\s*)?assert (\S+) (?:is|==) (\S+)$/.exec(line)
  if (py) return {actual: py[1], expected: py[2]}
  return null
}

export function failureParts(error: string): FailureParts {
  const diagnostic = error.trim()
  for (const line of diagnostic.split('\n')) {
    const parsed = comparison(line.trim())
    if (parsed) return {diagnostic, ...parsed}
  }
  return {diagnostic}
}
