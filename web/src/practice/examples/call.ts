export const MAX_ARGUMENT_TEXT = 120_000
export const MAX_STRING_ARGUMENT = 100_000

export type ExampleSpec = {
  id: string
  entries: {js: string, py: string}
  arity: number
  params: readonly string[]
}

// Fallback for the original standalone demo catalog.
const PHRASE: ExampleSpec = {
  id: '01',
  entries: {js: 'phrasePalindrome', py: 'phrase_palindrome'},
  arity: 1,
  params: ['string'],
}

const SPECS = [PHRASE]

export type ExampleBlock =
  | {enabled: true, spec: ExampleSpec}
  | {enabled: false, reason: string}

export function exampleSpec(id: string): ExampleSpec | undefined {
  return SPECS.find(item => item.id === id)
}

export function entryNames(spec: ExampleSpec): string[] {
  return [spec.entries.js, spec.entries.py]
}

function contractSource(prompt: string): string {
  const section = prompt.split(/^## /m).find(part => part.startsWith('Contract\n') || part === 'Contract')
  return section ?? ''
}

export function exampleBlock(kata: {id: string, prompt: string, example?: ExampleSpec}): ExampleBlock {
  const spec = kata.example ?? exampleSpec(kata.id)
  if (spec) return {enabled: true, spec}
  if (/^\s*(?:export\s+)?class\s+/m.test(contractSource(kata.prompt))) {
    return {
      enabled: false,
      reason: 'Run example needs an adapter for this class or custom value. Run tests still runs the full suite.',
    }
  }
  return {
    enabled: false,
    reason: 'Run example is not available for this kata yet. Run tests still runs the full suite.',
  }
}

const ESCAPE: Record<string, string> = {
  '\\': '\\',
  '"': '"',
  "'": "'",
  n: '\n',
  t: '\t',
  r: '\r',
}

function parseString(text: string, start: number): {value: string, next: number} | null {
  const quote = text[start]
  if (quote !== '"' && quote !== "'") return null
  let value = ''
  for (let index = start + 1; index < text.length; index++) {
    const ch = text[index]
    if (ch === '\\') {
      const mapped = ESCAPE[text[index + 1]]
      if (mapped === undefined) return null
      value += mapped
      index++
      continue
    }
    if (ch === quote) return {value, next: index + 1}
    if (ch === '\n') return null
    value += ch
  }
  return null
}

// Published prompt calls only. This is not an evaluator: a string stays a string.
export function parseCall(input: string, names: readonly string[]): unknown[] | null {
  const text = input.trim()
  const open = text.indexOf('(')
  if (open <= 0 || text[text.length - 1] !== ')') return null
  const name = text.slice(0, open).trim()
  if (!names.includes(name) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) return null
  // Normalize the literal syntax in published examples, never execute prompt text.
  if (text.length > MAX_ARGUMENT_TEXT) return null
  let json = '['
  const stack: string[] = []
  for (let i = open + 1; i < text.length - 1;) {
    const ch = text[i]
    if (ch === '"' || ch === "'") {
      const parsed = parseString(text, i)
      if (!parsed) return null
      json += JSON.stringify(parsed.value)
      i = parsed.next
      continue
    }
    if (ch === '(' || ch === '[') {
      if (stack.length >= 32) return null
      stack.push(ch === '(' ? ')' : ']')
      json += '['
    } else if (ch === ')' || ch === ']') {
      if (stack.pop() !== ch) return null
      json += ']'
    } else if (/[a-zA-Z]/.test(ch)) {
      const word = /^(None|null|True|true|False|false)\b/.exec(text.slice(i))?.[0]
      if (!word) return null
      json += word === 'None' ? 'null' : word.toLowerCase()
      i += word.length
      continue
    } else if (/[\s,0-9.-]/.test(ch)) json += ch
    else return null
    i++
  }
  if (stack.length) return null
  try { return JSON.parse(json + ']') } catch { return null }
}

export function argumentsJson(input: string, names: readonly string[]): string | null {
  const args = parseCall(input, names)
  return args ? JSON.stringify(args) : null
}

export function firstArgumentText(cases: readonly {input?: string}[], names: readonly string[]): string {
  for (const item of cases) {
    if (!item.input) continue
    const json = argumentsJson(item.input, names)
    if (json) return json
  }
  return '[]'
}

export function sameJson(left: unknown, right: unknown): boolean {
  if (left === undefined || right === undefined) return false
  return JSON.stringify(left) === JSON.stringify(right)
}

export function publishedExpected(
  cases: readonly {input?: string, expected?: string}[],
  args: unknown[],
  names: readonly string[],
): string | null {
  for (const item of cases) {
    if (!item.input || item.expected === undefined) continue
    const parsed = parseCall(item.input, names)
    if (parsed && sameJson(parsed, args)) return item.expected
  }
  return null
}

export type ParsedArgs = {ok: true, args: unknown[]} | {ok: false, message: string}

export function parseExampleArgs(text: string, spec: ExampleSpec): ParsedArgs {
  if (text.length > MAX_ARGUMENT_TEXT) return {ok: false, message: 'Arguments are too large.'}
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    return {ok: false, message: 'Arguments must be a JSON array.'}
  }
  if (!Array.isArray(value)) return {ok: false, message: 'Arguments must be a JSON array.'}
  if (value.length !== spec.arity) {
    const noun = spec.arity === 1 ? 'argument' : 'arguments'
    return {ok: false, message: `This example takes ${spec.arity} ${noun}.`}
  }
  for (let index = 0; index < value.length; index++) {
    const arg = value[index]
    const kind = spec.params[index]
    if (kind === 'string') {
      if (typeof arg !== 'string') return {ok: false, message: `Argument ${index + 1} must be a string.`}
      if (arg.length > MAX_STRING_ARGUMENT) return {ok: false, message: 'Arguments are too large.'}
    } else if (kind === 'integer') {
      if (!Number.isSafeInteger(arg)) return {ok: false, message: `Argument ${index + 1} must be an integer.`}
    } else if (!(arg === null && kind === 'nullable-array') && !Array.isArray(arg)) {
      return {ok: false, message: `Argument ${index + 1} must be an array.`}
    }
  }
  return {ok: true, args: value}
}

// Suite and example requests are different objects. One cannot carry the other field.
export function runnerFields(job:
  | {kind: 'suite', tests: string}
  | {kind: 'example', entry: string, args: unknown[]},
): {tests: string} | {example: {entry: string, args: unknown[]}} {
  if (job.kind === 'suite') return {tests: job.tests}
  return {example: {entry: job.entry, args: job.args}}
}
