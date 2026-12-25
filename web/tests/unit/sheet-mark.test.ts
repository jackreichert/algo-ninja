import {expect, test} from 'vitest'
import {sheetMark, solvedWhen} from '../../src/ui/sheet-mark'

test('a solved language gets a check and an open language stays a word', () => {
  expect(sheetMark('js', 'solved')).toBe('JS ✓ Solved')
  expect(sheetMark('py', 'solved')).toBe('PY ✓ Solved')
  expect(sheetMark('js', 'open')).toBe('JS Open')
  expect(sheetMark('py', 'open')).toBe('PY Open')
})

test('a solved mark names the UTC minute and an open or invalid stamp does not', () => {
  expect(solvedWhen('2026-12-19T00:00:00+00:00')).toBe('Solved 19 Dec 2026, 00:00 UTC')
  expect(solvedWhen('2026-01-01T15:04:05Z')).toBe('Solved 1 Jan 2026, 15:04 UTC')
  expect(solvedWhen(undefined)).toBeUndefined()
  expect(solvedWhen('2026-12-19T00:00:00+01:00')).toBeUndefined()
  expect(solvedWhen('not-a-date')).toBeUndefined()
})
