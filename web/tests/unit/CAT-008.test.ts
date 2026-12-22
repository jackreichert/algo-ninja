import {execFileSync} from 'node:child_process'
import {expect, test} from 'vitest'
import {applyRun, emptyState, type Language} from '../../src/practice/progress'
import {redoSheet} from '../../src/practice/redo'
import {reviewSkills, type ArchiveOutcome} from '../../src/practice/skillReview'

const early = '2026-12-19T00:00:00Z'
const at = '2026-12-20T00:00:00Z'
const late = '2026-12-21T00:00:00Z'
const tags = new Map([
  ['a', ['stack', 'queue', 'stack']],
  ['b', ['queue', 'stack']],
  ['c', ['stack']],
  ['untagged', []],
])
const outcome = (kata: string, lang: Language = 'js', passed = false, time = at): ArchiveOutcome =>
  ({kata, lang, at: time, passed})
const pair = [outcome('a'), outcome('b')]
const noMarks = new Map()

test('unknowns, open sheets, repeated archives and duplicate tags cannot create evidence', () => {
  expect(reviewSkills('js', [], noMarks, tags)).toEqual([])
  const records = [outcome('c'), outcome('c'), outcome('untagged'), outcome('retired'),
    outcome('a', 'py'), outcome('b', 'js', false, 'not a date')]
  expect(reviewSkills('js', records, noMarks, tags)).toEqual([])
  expect(reviewSkills('py', records, noMarks, tags)).toEqual([])
  expect(reviewSkills('js', [outcome('a')], noMarks, tags)).toEqual([])
})

test('intersecting tags count distinct IDs with deterministic ordering and a tunable minimum', () => {
  const records = Object.freeze([outcome('c'), ...pair, outcome('a')])
  const summary = reviewSkills('js', records, noMarks, tags)
  expect(summary).toEqual([
    {skill:'queue', language:'js', kataIds:['a','b'], reason:'archived-without-recorded-pass'},
    {skill:'stack', language:'js', kataIds:['a','b','c'], reason:'archived-without-recorded-pass'},
  ])
  expect(reviewSkills('js', [...records].reverse(), noMarks, tags, 3)).toEqual([summary[1]])
  for (const minimum of [1, 2.5, NaN]) {
    expect(() => reviewSkills('js', records, noMarks, tags, minimum)).toThrow(RangeError)
  }
})

test('latest eligible archive wins and simultaneous passes retire uncertain evidence', () => {
  for (const stamp of [late, '2026-12-20T00:00:00.000+00:00']) {
    const records = [outcome('a','js',true,stamp), ...pair]
    expect(reviewSkills('js', records, noMarks, tags)).toEqual([])
    expect(reviewSkills('js', records.reverse(), noMarks, tags)).toEqual([])
  }
  const older = [outcome('b','js',true,early), outcome('b','py',true,late)]
  expect(reviewSkills('js', [...pair, ...older], noMarks, tags)).toHaveLength(2)
})

test('a later or simultaneous pass retires only its own language and kata', () => {
  const records = [...pair, outcome('a','py'), outcome('b','py')]
  for (const solvedAt of [late, at]) {
    const marks = new Map([['a', {py:{solvedAt}}]])
    expect(reviewSkills('py', records, marks, tags)).toEqual([])
    expect(reviewSkills('js', records, marks, tags)).toHaveLength(2)
  }
  for (const solvedAt of [undefined, early, 'invalid']) {
    const marks = new Map([['a', {js:{solvedAt}}]])
    expect(reviewSkills('js', records, marks, tags)).toHaveLength(2)
  }
})

test('Redo after a pass preserves recovery without exposing source or changing state', () => {
  function simulate(text: string) {
    let state = emptyState()
    for (const kataId of ['a','b']) {
      state = redoSheet(state, {kataId, lang:'js', text, stub:'', at:early}).state
    }
    const summarize = () => {
      const before = JSON.stringify(state)
      const records = state.archives.map(({kata, lang, at, passed}) => ({kata, lang, at, passed}))
      const marks = new Map(Object.entries(state.katas).map(([id, record]) => [id, record.progress]))
      const result = reviewSkills('js', records, marks, tags)
      expect(JSON.stringify(state)).toBe(before)
      return result
    }
    const initial = summarize()
    expect(initial).toHaveLength(2)
    state = applyRun(state, 'a', 'js', {kind:'single', current:true, complete:true, passed:true, at})
    expect(summarize()).toEqual([])
    state = redoSheet(state, {kataId:'a', lang:'js', text, stub:'', at:late}).state
    expect(state.katas.a.progress.js).toEqual({solves:1, passed:false, solvedAt:at})
    expect(summarize()).toEqual([])
    return initial
  }
  expect(simulate('synthetic one')).toEqual(simulate('synthetic two'))
})

test('actual catalog tags stay in a test-only fixture for the stack path', () => {
  const fixture = execFileSync('python3', ['-c', `
import json
from dojo.catalog import discover
print(json.dumps([[k.id, k.skills.concepts + k.skills.structures + k.skills.techniques]
                  for k in discover() if k.id in {"09", "32", "33"}]))
`], {cwd:'..', encoding:'utf8'})
  const skills = new Map<string, string[]>(JSON.parse(fixture))
  const records = ['09','32','33'].map(id => outcome(id, 'py'))
  const result = reviewSkills('py', records, noMarks, skills)
  expect(result.find(item => item.skill === 'stack')?.kataIds).toEqual(['09','32','33'])
  expect(result.find(item => item.skill === 'data-structure')?.kataIds).toEqual(['09','32'])
  expect(result.some(item => item.skill === 'monotonic-stack')).toBe(false)
})
