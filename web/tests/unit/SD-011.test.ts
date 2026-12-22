import {execFileSync} from 'node:child_process'
import {cpSync, existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {expect, test} from 'vitest'
import {formatDiagnostic, validateCourse} from '../../scripts/system-designs/validate.mjs'

const web = join(dirname(fileURLToPath(import.meta.url)), '../..')
const repo = join(web, '..')
const course = join(repo, 'system-designs')
const template = join(repo, 'templates/system-design/sample-relay')
const publishScript = join(web, 'scripts/system-designs/publish.py')
const marker = 'ci-only-fixture-marker'
const fixtureEdge = 'skip-provider'

function publish(root: string, dest: string) {
  return execFileSync('python3', [publishScript, root, dest], {cwd: web, encoding: 'utf8'})
}

function walk(dir: string): string[] {
  if (!existsSync(dir)) return []
  return readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
}

function textFiles(dir: string): string[] {
  return walk(dir).filter(path => /\.(json|html|js|css|svg|txt|md)$/.test(path))
}

function lines(root: string): string[] {
  return validateCourse(root).errors.map(formatDiagnostic)
}

function editJson(file: string, change: (value: Record<string, unknown>) => void) {
  const value = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>
  change(value)
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
}

function copyTemplate(root: string, slug: string) {
  const dest = join(root, slug)
  cpSync(template, dest, {recursive: true})
  return dest
}

function readerPair(dir: string, slug: string, title: string) {
  const folder = join(dir, slug)
  mkdirSync(folder, {recursive: true})
  writeFileSync(join(folder, 'question.md'), [
    `# ${title}`,
    '',
    'A reader-only case keeps its place in the study order.',
    '',
    '## Clarifying questions',
    '',
    '1. What is the limit?',
    '',
    '## Decision round',
    '',
    'Who stops the change?',
    '',
  ].join('\n'))
  writeFileSync(join(folder, 'answers.md'), [
    `# ${title}`,
    '',
    '## Clarifying answers',
    '',
    'The limit is one request.',
    '',
    '## Decision review',
    '',
    'Stop when the customer report repeats.',
    '',
  ].join('\n'))
}

test('the real course validates and the template is not a discovered question', () => {
  const result = validateCourse(course)
  expect(result.errors.map(formatDiagnostic)).toEqual([])
  expect(result.ok).toBe(true)
  const pairs = readdirSync(course, {withFileTypes: true})
    .filter(entry => entry.isDirectory() && existsSync(join(course, entry.name, 'question.md')))
    .map(entry => entry.name)
  const interactive = pairs.filter(name => existsSync(join(course, name, 'exercise.json')))
  expect(result.interactive).toBe(interactive.length)
  expect(result.reader).toBe(pairs.length - interactive.length)
  expect(interactive.length).toBeGreaterThan(0)
  expect(interactive.length).toBeGreaterThanOrEqual(20)
  expect(template.startsWith(course)).toBe(false)
  expect(existsSync(join(course, 'sample-relay'))).toBe(false)

  const discovered = JSON.parse(execFileSync('python3', ['-c', [
    'import json',
    'from dojo.catalog import discover',
    'print(json.dumps([{"id": kata.id, "slug": kata.slug, "path": str(kata.path)} for kata in discover()]))',
  ].join('\n')], {cwd: repo, encoding: 'utf8'})) as {id: string, slug: string, path: string}[]
  expect(discovered.length).toBeGreaterThan(0)
  expect(discovered.some(kata => kata.id === 'sample-relay' || kata.slug === 'sample-relay' || kata.path.includes('templates'))).toBe(false)
  expect(discovered.every(kata => kata.path.includes(`${join('katas')}`))).toBe(true)
})

test('a copied template is valid, a missing bundle is fine, and a partial bundle fails studio validation only', () => {
  const root = mkdtempSync(join(tmpdir(), 'studio-011-'))
  try {
    copyTemplate(root, 'sample-relay')
    expect(validateCourse(root).ok).toBe(true)

    const plain = mkdtempSync(join(tmpdir(), 'studio-011-plain-'))
    try {
      readerPair(plain, '01-plain', 'Plain')
      const missing = validateCourse(plain)
      expect(missing.ok).toBe(true)
      expect(missing.interactive).toBe(0)
      expect(missing.reader).toBe(1)
      const dest = mkdtempSync(join(tmpdir(), 'studio-011-out-'))
      try {
        expect(publish(plain, dest)).toContain('system-design pairs: 1')
        expect(walk(dest).some(path => path.endsWith('exercise.json') || path.includes(`${join('fixtures')}`))).toBe(false)
      } finally {
        rmSync(dest, {recursive: true, force: true})
      }
    } finally {
      rmSync(plain, {recursive: true, force: true})
    }

    const mixed = mkdtempSync(join(tmpdir(), 'studio-011-partial-'))
    try {
      readerPair(mixed, '01-plain', 'Plain')
      readerPair(mixed, '02-broken', 'Broken')
      writeFileSync(join(mixed, '02-broken/exercise.json'), '{')
      const failed = lines(mixed)
      expect(failed.some(line => line.includes('02-broken/exercise.json') && line.includes('rule exercise') && line.includes('not valid JSON'))).toBe(true)
      const dest = mkdtempSync(join(tmpdir(), 'studio-011-out-'))
      try {
        expect(publish(mixed, dest)).toContain('system-design pairs: 2')
        const index = JSON.parse(readFileSync(join(dest, 'index.json'), 'utf8')) as {questions: {slug: string}[]}
        expect(index.questions.map(question => question.slug)).toEqual(['01-plain', '02-broken'])
        expect(walk(dest).some(path => path.endsWith('exercise.json'))).toBe(false)
      } finally {
        rmSync(dest, {recursive: true, force: true})
      }
    } finally {
      rmSync(mixed, {recursive: true, force: true})
    }
  } finally {
    rmSync(root, {recursive: true, force: true})
  }
})

test('duplicate ids, bad units, unknown predicates, a missing reference, and a wrong finding name the file and the rule', () => {
  const root = mkdtempSync(join(tmpdir(), 'studio-011-bad-'))
  try {
    copyTemplate(root, '01-one')
    copyTemplate(root, '02-two')
    const duplicate = lines(root).join('\n')
    expect(duplicate).toContain('02-two/exercise.json: rule sample-relay: duplicate-id at id:')
    expect(duplicate).toContain('01-one/exercise.json')

    const unitsRoot = mkdtempSync(join(tmpdir(), 'studio-011-units-'))
    copyTemplate(unitsRoot, 'sample-relay')
    editJson(join(unitsRoot, 'sample-relay/scenarios.json'), value => {
      const units = value.units as Record<string, string>
      units.shortfall = 'byte'
    })
    const units = lines(unitsRoot).join('\n')
    expect(units).toContain('sample-relay/scenarios.json: rule shortfall: invalid-unit at units.shortfall:')

    const predicateRoot = mkdtempSync(join(tmpdir(), 'studio-011-predicate-'))
    copyTemplate(predicateRoot, 'sample-relay')
    editJson(join(predicateRoot, 'sample-relay/rubric.json'), value => {
      const rules = value.rules as {id: string, predicate: string}[]
      rules[0].predicate = 'process.exit(1)'
    })
    const predicate = lines(predicateRoot).join('\n')
    expect(predicate).toContain('sample-relay/rubric.json: rule delivery:')
    expect(predicate).toContain('not an expression')

    const unknownRoot = mkdtempSync(join(tmpdir(), 'studio-011-unknown-'))
    copyTemplate(unknownRoot, 'sample-relay')
    editJson(join(unknownRoot, 'sample-relay/rubric.json'), value => {
      const rules = value.rules as {predicate: string}[]
      rules[0].predicate = 'customScore'
    })
    const unknown = lines(unknownRoot).join('\n')
    expect(unknown).toContain('sample-relay/rubric.json: rule delivery: unknown-predicate at rules[0].predicate:')
    expect(unknown).toContain('Request that name for review')
    expect(unknown).not.toContain('function')

    const versionRoot = mkdtempSync(join(tmpdir(), 'studio-011-version-'))
    copyTemplate(versionRoot, 'sample-relay')
    editJson(join(versionRoot, 'sample-relay/exercise.json'), value => {
      value.exerciseVersion = 9
    })
    expect(lines(versionRoot).join('\n')).toContain('sample-relay/exercise.json: rule exerciseVersion: unknown-version')

    const typeRoot = mkdtempSync(join(tmpdir(), 'studio-011-type-'))
    copyTemplate(typeRoot, 'sample-relay')
    editJson(join(typeRoot, 'sample-relay/exercise.json'), value => {
      const allowed = value.allowedTypes as string[]
      allowed.push('satellite')
    })
    expect(lines(typeRoot).join('\n')).toContain('sample-relay/exercise.json: rule allowed-type:')

    const operationRoot = mkdtempSync(join(tmpdir(), 'studio-011-operation-'))
    copyTemplate(operationRoot, 'sample-relay')
    editJson(join(operationRoot, 'sample-relay/reference-design.json'), value => {
      const edges = value.edges as {id: string, operation: string}[]
      edges[0].operation = 'teleport'
    })
    const operation = lines(operationRoot).join('\n')
    expect(operation).toContain('sample-relay/reference-design.json: rule c-in: operation')
    expect(operation).toContain('teleport')

    const missingRoot = mkdtempSync(join(tmpdir(), 'studio-011-reference-'))
    copyTemplate(missingRoot, 'sample-relay')
    rmSync(join(missingRoot, 'sample-relay/reference-design.json'))
    const missing = lines(missingRoot).join('\n')
    expect(missing).toContain('sample-relay/reference-design.json: rule reference-design: partial-bundle')
    expect(missing).toContain('reference-design.json')

    const findingRoot = mkdtempSync(join(tmpdir(), 'studio-011-finding-'))
    copyTemplate(findingRoot, 'sample-relay')
    editJson(join(findingRoot, 'sample-relay/fixtures/outcomes.json'), value => {
      const reference = value.reference as Record<string, string>
      reference.delivery = 'Gap'
    })
    const finding = lines(findingRoot).join('\n')
    expect(finding).toContain('sample-relay/fixtures/outcomes.json: rule delivery: expected-finding at reference.delivery:')
    expect(finding).toContain('Expected "Gap"')
    expect(finding).toContain('"Met"')

    for (const dir of [unitsRoot, predicateRoot, unknownRoot, versionRoot, typeRoot, operationRoot, missingRoot, findingRoot]) {
      rmSync(dir, {recursive: true, force: true})
    }
  } finally {
    rmSync(root, {recursive: true, force: true})
  }
})

test('published readers keep study order and leave fixtures and reference material out of the opening view', () => {
  const dest = mkdtempSync(join(tmpdir(), 'studio-011-reader-'))
  try {
    const output = publish(course, dest)
    const names = readdirSync(course, {withFileTypes: true})
      .filter(entry => entry.isDirectory() && existsSync(join(course, entry.name, 'question.md')))
      .map(entry => entry.name)
      .sort()
    const index = JSON.parse(readFileSync(join(dest, 'index.json'), 'utf8')) as {questions: {slug: string}[]}
    expect(output).toContain(`system-design pairs: ${names.length}`)
    expect(index.questions.map(question => question.slug)).toEqual(names)
    expect(names[0]).toBe('01-algoexpert')
    expect(names).toContain('02-reddit-api')
    expect(names).toContain('16-notifications')
    expect(names).not.toContain('sample-relay')
    expect(existsSync(join(course, '01-algoexpert/exercise.json'))).toBe(true)
    const published = textFiles(dest).map(path => readFileSync(path, 'utf8')).join('\n')
    expect(published).not.toContain(marker)
    expect(published).not.toContain(fixtureEdge)
    expect(published).not.toContain('reference-design.json')
    const opening = readFileSync(join(dest, 'questions/16-notifications.json'), 'utf8')
    expect(opening).not.toContain('budgetPerSecond')
    expect(opening).not.toContain('## Clarifying answers')
    const dist = join(web, 'dist')
    if (!existsSync(dist)) throw new Error('web/dist is missing. Run npm --prefix web run build first.')
    const built = textFiles(dist).map(path => readFileSync(path, 'utf8')).join('\n')
    expect(built).not.toContain(marker)
    expect(built).not.toContain(fixtureEdge)
    expect(existsSync(join(dist, 'CONTRIBUTING.md'))).toBe(false)
    if (!__FLAGS__.systemDesign) {
      expect(existsSync(join(dist, 'system-designs'))).toBe(false)
      expect(textFiles(dist).some(path => path.includes('studio-canvas-'))).toBe(false)
      return
    }
    const builtOpening = readFileSync(join(dist, 'system-designs/questions/16-notifications.json'), 'utf8')
    expect(builtOpening).not.toContain('budgetPerSecond')
    expect(builtOpening).not.toContain(fixtureEdge)
  } finally {
    rmSync(dest, {recursive: true, force: true})
  }
})

test('the contribution guide and pull-request check stay outside the public build and do not need deploy credentials', () => {
  const guide = readFileSync(join(repo, 'CONTRIBUTING.md'), 'utf8')
  expect(join(repo, 'CONTRIBUTING.md').includes(`${join('web', 'public')}`)).toBe(false)
  expect(join(repo, 'CONTRIBUTING.md').includes(`${join('web', 'dist')}`)).toBe(false)
  expect(existsSync(join(web, 'public/CONTRIBUTING.md'))).toBe(false)
  for (const phrase of ['exercise.json', 'rubric.json', 'scenarios.json', 'reference-design.json', 'fixtures/', 'anyOf', 'boundedFailureRoute', 'discuss', 'pathCoverage', 'requiresConfig', 'templates/system-design/sample-relay']) {
    expect(guide).toContain(phrase)
  }
  expect(guide).toContain('does not deploy')
  const workflow = readFileSync(join(repo, '.github/workflows/studio-pr.yml'), 'utf8')
  expect(workflow).toContain('contents: read')
  expect(workflow).toContain('node web/scripts/system-designs/validate.mjs')
  expect(workflow).toContain('does not deploy')
  expect(workflow).not.toContain('secrets.')
  expect(workflow).not.toMatch(/actions\/(deploy|upload)-pages|actions-gh-pages/)
  expect(workflow).not.toContain('github_token')
})
