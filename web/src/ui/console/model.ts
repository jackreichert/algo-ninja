const channels = new Set([
  'log', 'warn', 'error', 'info', 'table', 'stdout', 'stderr', 'observed', 'return', 'expected',
])
const streams = new Set(['stdout', 'stderr'])
const specials = ['[Function]', '[Circular]', '[Unprintable]']
const limitNotice = /^Output limit reached\.(?: Tests continue\.)?$/

export type Level = 'Warning' | 'Error' | 'Traceback'

export type ConsoleLine = string | Entry

export type Entry = {
  caseIndex?: number
  group: string
  channel: string
  text: string
  level?: Level
}

export type Group = {
  caseIndex?: number
  id: string
  title: string
  entries: Entry[]
}

export type Piece =
  | {type: 'text', text: string}
  | {type: 'array' | 'object' | 'table', text: string}

export function levelFor(channel: string, text: string): Level | undefined {
  if (
    text.includes('Traceback (most recent call last)') ||
    /^\s*File ".+", line \d+/m.test(text) ||
    /^\s*at .+\(.+:\d+:\d+\)/m.test(text)
  ) return 'Traceback'
  if (channel === 'warn') return 'Warning'
  if (channel === 'error') return 'Error'
  if (channel === 'stderr' && /Error|Exception/.test(text)) return 'Error'
  return undefined
}

function titleFor(id: string) {
  if (id === 'setup') return 'Setup'
  if (id === 'example') return 'Example'
  return `Test ${id}`
}

function labeled(line: string): Entry | null {
  const match = /^(.*?) · ([A-Za-z]+)  ([\s\S]*)$/.exec(line)
  if (!match || !channels.has(match[2])) return null
  return {group: match[1], channel: match[2], text: match[3]}
}

// The limit notice is its own log entry, even when the previous stream chunk had no newline.
export function consoleModel(lines: ConsoleLine[]): {groups: Group[], truncated: string | null} {
  const entries: Entry[] = []
  let truncated: string | null = null
  for (const line of lines) {
    if (typeof line === 'string' && limitNotice.test(line)) {
      truncated = line
      continue
    }
    const last = entries.at(-1)
    // Partial stream writes can only continue within the same test, case and channel.
    const parsed = typeof line === 'string' ? labeled(line) : line
    if (last && streams.has(last.channel) && !last.text.endsWith('\n') &&
        (!parsed || (parsed.channel === last.channel && parsed.group === last.group &&
          parsed.caseIndex === last.caseIndex))) {
      last.text += parsed?.text ?? line
      last.level = levelFor(last.channel, last.text)
      continue
    }
    const entry = parsed ?? (typeof line === 'string' && line ? {group: 'setup', channel: 'log', text: line} : null)
    if (!entry) continue
    entries.push({...entry, level: levelFor(entry.channel, entry.text)})
  }
  const groups: Group[] = []
  for (const entry of entries) {
    const id = entry.group || 'setup'
    const current = groups.at(-1)
    if (current && current.id === id && current.caseIndex === entry.caseIndex) current.entries.push(entry)
    else groups.push({id, caseIndex: entry.caseIndex, title: titleFor(id), entries: [entry]})
  }
  return {groups, truncated}
}

function specialAt(text: string, index: number) {
  return specials.find(token => text.startsWith(token, index))
}

function balancedEnd(text: string, start: number) {
  const open = text[start]
  const close = open === '[' ? ']' : open === '{' ? '}' : ''
  if (!close) return null
  let depth = 0
  for (let index = start; index < text.length; index++) {
    if (text[index] === '[') {
      const special = specialAt(text, index)
      if (special) {
        index += special.length - 1
        continue
      }
      depth += 1
    } else if (text[index] === '{') depth += 1
    else if (text[index] === ']' || text[index] === '}') {
      depth -= 1
      if (depth === 0) return text[index] === close ? index + 1 : null
      if (depth < 0) return null
    }
  }
  return null
}

// Snapshots are the text already received. Expansion does not ask the worker.
export function pieces(channel: string, text: string): Piece[] {
  if (channel === 'table') return [{type: 'table', text}]
  const parts: Piece[] = []
  let plain = ''
  let index = 0
  while (index < text.length) {
    const special = specialAt(text, index)
    if (special) {
      plain += special
      index += special.length
      continue
    }
    if (text[index] === '[' || text[index] === '{') {
      const end = balancedEnd(text, index)
      // Empty {} and [] are already the whole value. A snapshot would hide
      // braces that are ordinary log text, such as `while (true) {}`.
      if (end !== null && end - index > 2) {
        if (plain) parts.push({type: 'text', text: plain})
        plain = ''
        parts.push({type: text[index] === '[' ? 'array' : 'object', text: text.slice(index, end)})
        index = end
        continue
      }
    }
    plain += text[index]
    index += 1
  }
  if (plain) parts.push({type: 'text', text: plain})
  return parts.length ? parts : [{type: 'text', text}]
}
