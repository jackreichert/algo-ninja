import {execFileSync} from 'node:child_process'
import {expect, test} from 'vitest'
import {suggestKata} from '../../src/practice/suggestKata'
import {reviewSkills} from '../../src/practice/skillReview'
import type {Language} from '../../src/practice/progress'

const ladders = {stacks: ['09','14','32','33','34'], queues: ['10','33','35']}
const skills = new Map([['32',['stack']], ['10',['queue']], ['33',['queue','stack']]])
const reviews = reviewSkills('js', ['10','32','33'].map(kata =>
  ({kata, lang:'js', at:'2026-02-01T00:00:00Z', passed:false})), new Map(), skills)
const catalog = ['09','10','14','32','33','34','35']
const solved = {js:['10','14','32','34'], py:['35']}
const request = {
  active:'33', language:'js' as Language, catalog, ladders, skills, reviews,
  mark:(id: string, lang: Language) => ({passed:false, solves:Number(solved[lang].includes(id))}),
}

test('a shared review wins even for a solved predecessor and ties use catalog order', () => {
  const choice = suggestKata(request)
  expect(choice).toMatchObject({id:'10', ladder:'queues', direction:'review',
    evidence:[{skill:'queue', kataIds:['10','33']}], reason:expect.stringContaining('previous')})
  expect(suggestKata({...request, reviews:[...reviews].reverse(), ladders:{queues:ladders.queues, stacks:ladders.stacks}})).toEqual(choice)
  expect(suggestKata({...request, catalog:[...catalog].reverse()})?.id).toBe('32')
  expect(suggestKata({...request, reviews:reviews.filter(item => item.skill === 'stack')})?.id).toBe('32')
})

test.each(['js','py'] as const)('matches Python options on both paths for %s', language => {
  const steps = JSON.parse(execFileSync('python3', ['-c', [
    'from dojo.ladders import options',
    'import json, sys',
    'print(json.dumps([vars(s) for s in options(*json.loads(sys.argv[1]))]))',
  ].join('\n'), JSON.stringify(['33', ladders, solved[language]])], {cwd:'..', encoding:'utf8'}))
  for (const {ladder, review, advance} of steps) {
    const path = {[ladder]:ladders[ladder as keyof typeof ladders]}
    const next = suggestKata({...request, language, ladders:path, reviews:[]})
    expect(next?.id ?? null).toBe(advance)
    const choice = suggestKata({...request, language, ladders:path})
    expect(choice?.id ?? null).toBe(language === 'js' ? review : advance)
  }
})

test('skip retired and solved steps, tolerate unassigned, first, last and exhausted paths', () => {
  expect(suggestKata({...request, active:'09'})?.id).toBe('33')
  expect(suggestKata({...request, active:'34'})).toBeNull()
  expect(suggestKata({...request, active:'unknown'})).toBeNull()
  expect(suggestKata({...request, ladders:{}})).toBeNull()
  expect(suggestKata({...request, catalog:['33','34']})).toBeNull()
  expect(suggestKata({...request, catalog:['09','33','35']})?.id).toBe('35')
  expect(suggestKata({...request, skills:new Map()})?.direction).toBe('advance')
})
