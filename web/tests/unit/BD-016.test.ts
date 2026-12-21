import {readFileSync} from 'node:fs'
import {expect, test} from 'vitest'
import {
  argumentsJson,
  entryNames,
  exampleBlock,
  exampleSpec,
  firstArgumentText,
  parseExampleArgs,
  publishedExpected,
  runnerFields,
  type ExampleSpec,
} from '../../src/practice/examples/call'
import {publishedCases} from '../../src/ui/results/readout'

const prompt = [
  '## Contract',
  '',
  '```python',
  'def phrase_palindrome(text: str) -> bool:',
  '```',
  '',
  '## Examples',
  '',
  '```python',
  'phrase_palindrome("A man, a plan, a canal: Panama") is True',
  'phrase_palindrome("race a car") is False',
  'phrase_palindrome("") is True',
  'phrase_palindrome("0P") is False',
  '```',
  '',
  '## Constraints',
  '',
].join('\n')

function spec(): ExampleSpec {
  const found = exampleSpec('01')
  if (!found) throw new Error('missing kata 01 descriptor')
  return found
}

test('kata 01 is a plain call and other signatures stay off', () => {
  const block = exampleBlock({id: '01', prompt})
  expect(block.enabled).toBe(true)
  if (!block.enabled) return
  expect(block.spec.entries).toEqual({js: 'phrasePalindrome', py: 'phrase_palindrome'})
  expect(block.spec.arity).toBe(1)
  expect(block.spec.params).toEqual(['string'])
  const stack = '## Contract\n\n```python\nclass PlainStack:\n    pass\n```\n'
  const blocked = exampleBlock({id: '12', prompt: stack})
  expect(blocked.enabled).toBe(false)
  if (blocked.enabled) return
  expect(blocked.reason).toContain('class or custom value')
  expect(blocked.reason).toContain('Run tests')
  const later = exampleBlock({
    id: '04',
    prompt: '## Contract\n\n```python\ndef bubble_sort(values: list[int]) -> list[int]:\n```\n',
  })
  expect(later.enabled).toBe(false)
  if (later.enabled) return
  expect(later.reason).toContain('not available')
  expect(later.reason).toContain('Run tests')
})

test('published examples keep their expected text until the arguments change', () => {
  const names = ['phrasePalindrome', 'phrase_palindrome']
  const cases = publishedCases(prompt, 'js')
  expect(firstArgumentText(cases, names)).toBe('["A man, a plan, a canal: Panama"]')
  expect(publishedExpected(cases, ['A man, a plan, a canal: Panama'], names)).toBe('True')
  expect(publishedExpected(cases, ['race a car'], names)).toBe('False')
  expect(publishedExpected(cases, [''], names)).toBe('True')
  expect(publishedExpected(cases, ['0P'], names)).toBe('False')
  expect(publishedExpected(cases, ['A man, a plan, a canal: Panama!'], names)).toBeNull()
  expect(publishedExpected(cases, ['while (true) {}'], names)).toBeNull()
  expect(publishedCases(prompt, 'py')).toEqual(cases)
})

test('arguments are a JSON array of the right shape, and code-like text stays data', () => {
  const phrase = spec()
  expect(parseExampleArgs('["while (true) {}"]', phrase)).toEqual({ok: true, args: ['while (true) {}']})
  expect(parseExampleArgs('["def f():\\n pass"]', phrase)).toEqual({ok: true, args: ['def f():\n pass']})
  expect(parseExampleArgs('while (true) {}', phrase)).toMatchObject({ok: false})
  expect(parseExampleArgs('"while (true) {}"', phrase)).toMatchObject({
    ok: false,
    message: 'Arguments must be a JSON array.',
  })
  expect(parseExampleArgs('[]', phrase).ok).toBe(false)
  expect(parseExampleArgs('["a","b"]', phrase).ok).toBe(false)
  expect(parseExampleArgs('[1]', phrase)).toMatchObject({ok: false, message: 'Argument 1 must be a string.'})
  expect(parseExampleArgs('[null]', phrase).ok).toBe(false)
  const big = JSON.stringify(['x'.repeat(100_001)])
  expect(parseExampleArgs(big, phrase)).toMatchObject({ok: false, message: 'Arguments are too large.'})
  expect(parseExampleArgs(JSON.stringify(['x'.repeat(100_000)]), phrase).ok).toBe(true)
  expect(parseExampleArgs(' '.repeat(120_001), phrase)).toMatchObject({ok: false, message: 'Arguments are too large.'})
})

test('an example request is not a suite request', () => {
  const suite = runnerFields({kind: 'suite', tests: 'the suite'})
  const example = runnerFields({kind: 'example', entry: 'phrasePalindrome', args: ['while (true) {}']})
  expect(suite).toEqual({tests: 'the suite'})
  expect(example).toEqual({example: {entry: 'phrasePalindrome', args: ['while (true) {}']}})
  expect('example' in suite).toBe(false)
  expect('tests' in example).toBe(false)
  const js = readFileSync(new URL('../../src/javascript-worker.js', import.meta.url), 'utf8')
  const py = readFileSync(new URL('../../src/python-worker.js', import.meta.url), 'utf8')
  const worker = readFileSync(new URL('../../src/worker.js', import.meta.url), 'utf8')
  expect(js).toContain('await fn(...args)')
  expect(py).toContain('getattr(solution, dojo_entry)')
  expect(py).toContain('target(*dojo_args)')
  expect(worker).toContain("data.example != null && data.tests == null")
  expect(js).not.toMatch(/\$\{args/)
  expect(py).not.toMatch(/\$\{args/)
  expect(py).not.toMatch(/source\s*\+/)
  expect(worker).not.toMatch(/source\s*\+/)
})

test('every supported kata supplies runnable published inputs for both languages', () => {
  const catalog = JSON.parse(readFileSync('src/generated.json', 'utf8'))
  for (const kata of catalog) {
    const block = exampleBlock(kata)
    if (!block.enabled) continue
    const names = entryNames(block.spec)
    for (const lang of ['js', 'py'] as const) {
      const cases = publishedCases(kata.prompt, lang, kata.literalCases)
      expect(cases.length, kata.slug).toBeGreaterThan(0)
      for (const item of cases) {
        const text = argumentsJson(item.input ?? '', names)
        expect(text, kata.slug).not.toBeNull()
        expect(parseExampleArgs(text!, block.spec).ok, kata.slug).toBe(true)
      }
    }
  }
})

test('the footer includes every native check once and keeps public calls first', () => {
  const catalog = JSON.parse(readFileSync('src/generated.json', 'utf8'))
  for (const kata of catalog) {
    for (const lang of ['js', 'py']) {
      const {ids, caseIds, tests} = kata[lang]
      const label = kata.slug + '.' + lang
      expect([...caseIds].sort(), label).toEqual([...ids].sort())
      expect(new Set(caseIds).size, label).toBe(ids.length)
      const source = lang === 'js' ? JSON.parse(tests).body : tests
      const markers = lang === 'js' ? /assert\.published\((\d+),/g : /with _dojo_case\((\d+)\)/g
      const indices = Array.from(String(source).matchAll(markers), hit => Number(hit[1]))
      expect(indices.sort((a,b) => a-b), label).toEqual((kata.literalCases ?? []).map((_: unknown,i: number) => i))
    }
  }
})
