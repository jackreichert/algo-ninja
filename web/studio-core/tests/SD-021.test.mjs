import assert from 'node:assert/strict'
import {readFileSync, readdirSync, existsSync} from 'node:fs'
import test from 'node:test'
import {parseRubric} from '../model/exercise.mjs'
import {evaluate} from '../evaluation/index.mjs'
import {blankDraft} from '../model/draft.mjs'

const bank = new URL('../../../system-designs/', import.meta.url)
const read = file => JSON.parse(readFileSync(new URL(file, bank), 'utf8'))

test('ordered hints survive validation and cannot affect findings or scores', () => {
  const slugs = readdirSync(bank).filter(slug => existsSync(new URL(slug + '/rubric.json', bank)))
  assert.ok(slugs.length > 0)
  for (const slug of slugs) {
    const rubric = read(slug + '/rubric.json')
    const parsed = parseRubric(rubric)
    assert.ok(parsed.ok, slug)
    for (const rule of parsed.rubric.rules) {
      if (rule.predicate !== 'discuss') {
        assert.equal(rule.hints?.length, 2, slug + ' ' + rule.id)
        assert.deepEqual(rule.hints, rubric.rules.find(item => item.id === rule.id).hints)
      }
    }
    const draft = blankDraft(rubric.exerciseId)
    const actual = evaluate(draft, rubric)
    assert.ok(actual.ok, slug)
    for (const rule of rubric.rules) delete rule.hints
    assert.deepEqual(actual, evaluate(draft, rubric), slug)
  }
})

test('bad hint data fails at the rule and older rubrics remain valid', () => {
  const rubric = read('03-typeahead/rubric.json')
  for (const hints of [null, 'one', [], ['only'], ['one', ' '], ['one', 'one '], ['x'.repeat(241), 'y'], ['a', 1]]) {
    rubric.rules[0].hints = hints
    const result = parseRubric(rubric)
    assert.equal(result.ok, false)
    assert.ok(result.errors.some(error => error.path === 'rules[0].hints'))
  }
  delete rubric.rules[0].hints
  assert.ok(parseRubric(rubric).ok)
})
