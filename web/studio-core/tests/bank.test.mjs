import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync, readdirSync, existsSync} from 'node:fs'
import {evaluate, parseExercise, parseRubric, blankDraft, parseDraft} from '../model/index.mjs'

const root = new URL('../../../system-designs/', import.meta.url)
const read = url => JSON.parse(readFileSync(url, 'utf8'))
const ids = new Set()
for (const name of readdirSync(root).filter(name => /^\d+-/.test(name))) {
  const dir = new URL(name + '/', root)
  const file = path => new URL(path, dir)
  const load = path => read(file(path))
  if (!existsSync(file('exercise.json')) && !existsSync(file('rubric.json'))) continue
  const exercise = load('exercise.json')
  const rubric = load('rubric.json')
  const reference = load('reference-design.json')
  test(name + ' has a unique draft, a valid rubric and a renderable reference', () => {
    assert(!ids.has(exercise.id))
    ids.add(exercise.id)
    assert(parseExercise(exercise).ok)
    assert(parseRubric(rubric).ok)
    assert.equal(rubric.exerciseId, exercise.id)
    assert.equal(reference.exerciseId, exercise.id)
    const parsed = parseDraft({...blankDraft(exercise.id), ...reference}, {exercise})
    assert(parsed.ok, JSON.stringify(parsed.errors))
    const report = evaluate(reference, rubric)
    assert(report.ok, JSON.stringify(report.errors))
    assert.equal(report.counts.Gap, 0, JSON.stringify(report.findings.filter(x => x.status === 'Gap')))
  })
  if (!rubric.rules.some(rule => rule.predicate === 'operationPath')) continue
  test(name + ' accepts a different architecture and rejects isolated components', () => {
    const alternative = load('fixtures/alternative.json')
    const broken = load('fixtures/disconnected.json')
    assert.notDeepEqual(alternative.edges, reference.edges)
    for (const [graph, expected] of [[alternative,'Met'],[broken,'Gap'],[blankDraft(exercise.id),'Gap']]) {
      const parsed = parseDraft({...blankDraft(exercise.id), ...graph}, {exercise})
      assert(parsed.ok, JSON.stringify(parsed.errors))
      const report = evaluate(graph, rubric)
      assert(report.ok, JSON.stringify(report.errors))
      for (const rule of rubric.rules) {
        const finding = report.findings.find(f => f.ruleId === rule.id)
        assert.equal(finding.status, rule.predicate === 'discuss' ? 'Discuss' : expected, rule.requirement)
        if (finding.status === 'Met') assert(finding.evidenceIds.edges.length > 0)
      }
    }
  })
}

test('a migration loop back to the same store does not count as a second destination', () => {
  const dir = new URL('19-tenant-migration/', root)
  const rubric = read(new URL('rubric.json', dir))
  const graph = read(new URL('reference-design.json', dir))
  graph.edges = graph.edges.filter(e => e.to !== 'target' || e.from === 'apply')
  graph.edges.find(e => e.from === 'apply').to = 'source'
  const result = evaluate(graph, rubric)
  assert(result.ok)
  assert.equal(result.findings.find(f => f.ruleId === 'destinations').status, 'Gap')
})

test('reject malformed operation paths before traversing the graph', () => {
  const rubric = read(new URL('03-typeahead/rubric.json', root))
  const draft = blankDraft(rubric.exerciseId)
  for (const routes of [[], [[['api'], ['unsupported'], ['database']]], [[['unknown'], ['read'], ['database']]], [[]]]) {
    rubric.rules[0].params = {routes}
    assert.equal(evaluate(draft, rubric).ok, false)
  }
})
