import {expect, test} from 'vitest'
import {showHeaderMenu} from '../../src/ui/shell/menu'

test('a crowded practice header keeps a menu when no other section is published', () => {
  expect(showHeaderMenu(1, true)).toBe(true)
  expect(showHeaderMenu(1, false)).toBe(false)
})

test('several sections keep the menu on a wide header', () => {
  expect(showHeaderMenu(3, false)).toBe(true)
})
