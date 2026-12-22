import {expect, test} from 'vitest'
import {accomplishments} from '../../src/practice/accomplishments'
import {PracticeStore} from '../../src/practice/storage'

const ids = ['01', '100', '200']
const catalog = ids.map(id => ({id, slug: id, title: id, difficulty: 'easy', minutes: 15, stub: 'private'}))
const run = {kind: 'single', complete: true, current: true, passed: true, at: '2026-01-01T00:00:00Z'} as const
const open = () => PracticeStore.open({getItem: () => null, setItem: () => {}}, new Set([...ids, '99']))
const read = (store: PracticeStore) => accomplishments(catalog, store.mark.bind(store))

test('count distinct current course IDs and preserve order without leaking other fields', () => {
  const store = open()
  for (const id of ['01', '200', '99']) store.recordRun(id, 'py', run)
  for (const id of ['100', '200']) store.recordRun(id, 'js', run)
  const before = store.exportText()
  const result = accomplishments([...catalog].reverse(), store.mark.bind(store))
  expect(result.totals).toEqual({total: 3, py: 2, js: 2, either: 3, both: 1})
  expect(result.rows.map(row => row.id)).toEqual(['200', '100', '01'])
  expect(result.rows[2]).toEqual({id: '01', slug: '01', title: '01', minutes: 15, difficulty: 'easy', js: 'open', py: 'solved'})
  expect(store.exportText()).toBe(before)
  expect(accomplishments([], store.mark.bind(store)).totals).toEqual({total: 0, js: 0, py: 0, both: 0, either: 0})
})

test('drafts and examples give no credit, failed current passes reopen, archived passes survive restore', () => {
  const store = open()
  store.setDraft('01', 'py', 'draft')
  store.recordRun('01', 'py', {...run, kind: 'example'})
  store.recordRun('100', 'js', run)
  store.recordRun('100', 'js', {...run, passed: false})
  expect(read(store).totals.either).toBe(0)
  for (const text of ['one', 'two']) {
    store.setDraft('200', 'js', text)
    store.recordRun('200', 'js', run)
    expect(store.redo({kataId: '200', lang: 'js', text, stub: '', at: run.at}).archived).toBe(true)
  }
  const restored = open()
  expect(restored.importText(store.exportText(), () => true).outcome).toBe('replaced')
  expect(read(restored).totals).toEqual({total: 3, js: 1, py: 0, either: 1, both: 0})
})
