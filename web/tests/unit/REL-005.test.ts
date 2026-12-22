import {readFileSync} from 'node:fs'
import {expect, test} from 'vitest'
import {PracticeStore} from '../../src/practice/storage'

const known = new Set(['01', '100', '200', 'another-kata'])

test.each([...known])('practice round trips the catalog ID %s in every section', id => {
  let saved = ''
  const port = {getItem: () => saved || null, setItem: (_key: string, text: string) => { saved = text }}
  const store = PracticeStore.open(port, known)
  store.setDraft(id, 'js', '// test')
  expect(store.failure).toBeNull()
  expect(PracticeStore.open(port, known).draft(id, 'js')).toBe('// test')

  const fixture = readFileSync('fixtures/backups/practice-v1.json', 'utf8').replaceAll('"01"', JSON.stringify(id))
  expect(store.importText(fixture, () => true).outcome).toBe('replaced')
  const restored = PracticeStore.open(port, known)
  expect(JSON.parse(restored.exportText())).toEqual(JSON.parse(fixture))
  const before = saved
  const unknown = fixture.replaceAll(JSON.stringify(id), '"missing-kata"')
  expect(restored.importText(unknown, () => true).reason).toBe('id')
  expect(saved).toBe(before)
})
