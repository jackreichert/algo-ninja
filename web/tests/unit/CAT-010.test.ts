import {expect, test} from 'vitest'
import {dueReviews} from '../../src/practice/dueReviews'
import type {Language} from '../../src/practice/progress'

const pass = (date: string, kata = '09', lang: Language = 'js') =>
  ({kata, lang, at:date+'T23:59:59Z', passed:true})
const empty = new Map()
const days = ['2024-02-28','2024-02-29','2024-03-03','2024-03-10','2024-03-24']
test.each(['2024-02-29','2024-03-03','2024-03-10','2024-03-24','2024-04-07'])(
  'UTC boundaries, leap day, DST and interval cap at %s', due => {
    const events = days.filter(date => date < due).map(date => pass(date))
    const at = Date.parse(due+'T00:00:00Z')
    const list = (delta:number) => dueReviews(new Date(at + delta), ['09'], events, empty)
    expect(list(-1)).toEqual([])
    expect(list(0)).toEqual([{id:'09', language:'js', due, reason:'spaced-review'}])
    expect(list(1)).toEqual(list(0))
  })

const now = new Date('2024-03-10T12:00:00Z')
test('same-day solves, repeated restore and Redo days later count only once', () => {
  const rows = [pass('2024-03-02'), {...pass('2024-03-02'), at:'2024-03-02T13:00:00+00:00'}]
  const marks = new Map([['09', {js:{solvedAt:'2024-03-02T13:00:00Z'}}]])
  const expected = [{id:'09', language:'js', due:'2024-03-03', reason:'spaced-review'}]
  expect(dueReviews(now, ['09'], rows, empty)).toEqual(expected)
  expect(dueReviews(now, ['09'], [pass('2024-03-05'), pass('2024-03-05')], marks)).toEqual(expected)
  expect(dueReviews(now, ['09'], [], marks)).toEqual(expected)
  expect(dueReviews(now, ['09'], [pass('2024-03-05'), ...rows], marks)[0].due).toBe('2024-03-08')
})

test('only a documented miss resets the interval and the next pass starts fresh', () => {
  const draft = {...pass('2024-03-04'), passed:false}
  const events = [pass('2024-03-01'), pass('2024-03-02'), draft]
  expect(dueReviews(now, ['09'], events, empty)[0].due).toBe('2024-03-05')
  const miss = {...draft, confirmedMiss:true}
  expect(dueReviews(now, ['09'], [miss], empty)).toEqual([])
  expect(dueReviews(now, ['09'], [miss, ...events], empty, [2,5])[0]).toMatchObject({
    due:'2024-03-06', reason:'retry-after-miss'})
  expect(dueReviews(now, ['09'], [...events, miss, pass('2024-03-05')], empty)[0]).toMatchObject({
    due:'2024-03-06', reason:'spaced-review'})
})

test('orders by date and ID, isolates languages, ignores unknown dates and retired IDs', () => {
  const events = [pass('2024-03-02'), pass('2024-03-01','09','py'), pass('2024-03-01','100'),
    pass('2024-03-10'), pass('2024-02-30'), pass('2024-03-01','gone')]
  const marks = new Map([['32',{py:{solvedAt:undefined}}]])
  const list = () => dueReviews(now, ['32','100','09','09'], events, marks)
  expect(list().map(row => [row.id,row.language,row.due])).toEqual([
    ['09','py','2024-03-02'], ['100','js','2024-03-02'], ['09','js','2024-03-03']])
  const result = list()
  events.reverse()
  expect(list()).toEqual(result)
  expect(dueReviews(now, [], [], empty)).toEqual([])
  for (const intervals of [[],[0],[-1],[1.5]]) {
    expect(() => dueReviews(now, [], [], empty, intervals)).toThrow(RangeError)
  }
})
