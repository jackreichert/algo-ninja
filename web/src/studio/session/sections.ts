const HEADING = /^(#{1,6})[ \t]+(.+?)[ \t]*$/

export function markdownSection(source: string, title: string): string | null {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const wanted = title.trim().toLowerCase()
  let start = -1
  let level = 0
  let fenced = false
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index]
    if (line.startsWith('```')) {
      fenced = !fenced
      continue
    }
    if (fenced) continue
    const match = HEADING.exec(line)
    if (!match) continue
    const headingLevel = match[1].length
    const heading = match[2].trim().toLowerCase()
    if (start < 0) {
      if (heading === wanted) {
        start = index
        level = headingLevel
      }
      continue
    }
    if (headingLevel <= level) return lines.slice(start, index).join('\n').trim()
  }
  if (start < 0) return null
  return lines.slice(start).join('\n').trim()
}
