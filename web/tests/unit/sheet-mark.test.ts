import {expect, test} from 'vitest'
import {sheetMark} from '../../src/ui/sheet-mark'

test('a solved language gets a check and an open language stays a word', () => {
  expect(sheetMark('js', 'solved')).toBe('JS ✓ Solved')
  expect(sheetMark('py', 'solved')).toBe('PY ✓ Solved')
  expect(sheetMark('js', 'open')).toBe('JS Open')
  expect(sheetMark('py', 'open')).toBe('PY Open')
})
