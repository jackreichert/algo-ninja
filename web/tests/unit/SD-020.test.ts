import {expect, test} from 'vitest'
import {exportHistory, mergeHistory, parseHistory} from '../../src/studio/review/history'

const row = {
  at: '2026-12-22T00:00:00.000Z',
  id: 'dec0de00-1111-4444-8111-000000000000',
  rubricVersion: 1,
  counts: {Gap: 1, 'Needs detail': 2, Discuss: 0, Met: 4},
}
const exercise = 'typeahead'
const backup = exportHistory(exercise, [row])

test('restoring a file twice preserves distinct completed checks across rubrics', () => {
  const newer = {...row, id: 'abc00000-2222-4444-8111-000000000000', rubricVersion: 2, at: '2026-12-22T00:02:00.000Z'}
  const saved = parseHistory(exercise, backup)
  expect(mergeHistory(saved, [...saved, newer])).toEqual([newer, row])
  expect(saved).toEqual([row])
})

test('reject incompatible records and conflicting ids without overwriting history', () => {
  expect(() => parseHistory('other', backup)).toThrow()
  expect(() => parseHistory(exercise, backup.replace('"version":1', '"version":2'))).toThrow()
  expect(() => parseHistory(exercise, '{"exerciseId":"typeahead","nodes":[]}')).toThrow()
  for (const bad of [{at: 'invalid'}, {id: 'bad'}, {rubricVersion: 0}, {counts: {...row.counts, Gap: -1}}]) {
    expect(() => parseHistory(exercise, JSON.stringify({version: 1, exerciseId: exercise, records: [{...row, ...bad}]}))).toThrow()
  }
  expect(() => mergeHistory([row], [{...row, rubricVersion: 2}])).toThrow()
})
