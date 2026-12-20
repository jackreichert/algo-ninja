import {expect, test} from 'vitest'
import {archiveFileName, attemptLabel, copiesBefore, type Archive} from '../../src/practice/attempts'
import {MAX_DRAFT_CHARS, STORAGE_KEY} from '../../src/practice/backup'
import {sheetStatus} from '../../src/practice/progress'
import {PracticeStore, type StoragePort} from '../../src/practice/storage'

const ids = new Set(['01', '02'])
const pyAt = '2026-12-19T01:02:03+00:00'
const jsAt = '2026-12-18T04:05:06+00:00'
const at = '2026-12-19T14:39:54+00:00'
const stub = 'def blank():\n    raise Error("stub")\n'
const jsStub = 'export function blank() {\n  throw new Error("stub")\n}\n'
const draftA = 'draft A\nline two\n'
const draftB = 'draft B\n'

function memory(seed?: string): StoragePort & {values: Map<string, string>, failWrites: number} {
  const values = new Map<string, string>()
  if (seed !== undefined) values.set(STORAGE_KEY, seed)
  const port = {
    values,
    failWrites: 0,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (port.failWrites > 0) {
        port.failWrites -= 1
        const error = new Error('full')
        error.name = 'QuotaExceededError'
        throw error
      }
      values.set(key, value)
    },
  }
  return port
}

test('a passed archive stays solved, resets hints, and leaves the other language', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', draftA)
  store.setDraft('01', 'js', 'js sheet\n')
  store.recordRun('01', 'js', {kind: 'single', current: true, complete: true, passed: true, at: jsAt})
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: true, at: pyAt})
  store.reveal('01')
  store.reveal('01')
  store.reveal('02')

  const result = store.redo({kataId: '01', lang: 'py', text: draftA, stub, at, minutes: 18})
  expect(result).toEqual({ok: true, archived: true, changed: true})
  const reloaded = PracticeStore.open(saved, ids)
  expect(sheetStatus(reloaded.mark('01', 'py'))).toBe('solved')
  expect(reloaded.mark('01', 'py')).toEqual({passed: false, solves: 1, solvedAt: pyAt})
  expect(reloaded.draft('01', 'py')).toBe(stub)
  expect(reloaded.hintDepth('01')).toBe(0)
  expect(reloaded.hintDepth('02')).toBe(1)
  expect(reloaded.draft('01', 'js')).toBe('js sheet\n')
  expect(reloaded.mark('01', 'js')).toEqual({passed: true, solves: 0, solvedAt: jsAt})
  expect(reloaded.archivesFor('01', 'js')).toEqual([])

  const archived = reloaded.archivesFor('01', 'py')
  expect(archived).toEqual([{
    kata: '01',
    lang: 'py',
    at,
    source: draftA,
    passed: true,
    hints: 2,
    minutes: 18,
  }])
  expect(attemptLabel(archived[0], 1)).toBe('1  2026-12-19 14:39  passed  2 hints  18 min')
  expect(reloaded.exportText()).toContain('draft A\\nline two\\n')
  expect(reloaded.exportText()).not.toContain('draft A\nline two')
})

test('a failed archive does not increment solves and an exact stub is not archived', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', 'not the stub\n')
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: false, at: null})
  store.reveal('01')
  const failed = store.redo({kataId: '01', lang: 'py', text: 'not the stub\n', stub, at})
  expect(failed.archived).toBe(true)
  expect(sheetStatus(store.mark('01', 'py'))).toBe('open')
  expect(store.mark('01', 'py')).toEqual({passed: false, solves: 0})
  expect(store.archivesFor('01', 'py')[0].passed).toBe(false)
  expect(store.archivesFor('01', 'py')[0].hints).toBe(1)
  expect(store.archivesFor('01', 'py')[0].minutes).toBeUndefined()
  expect(store.hintDepth('01')).toBe(0)
  expect(store.draft('01', 'py')).toBe(stub)

  const writes = saved.values.get(STORAGE_KEY)
  const blank = store.redo({kataId: '01', lang: 'py', text: stub, stub, at})
  expect(blank).toEqual({ok: true, archived: false, changed: false})
  expect(saved.values.get(STORAGE_KEY)).toBe(writes)
  expect(store.archivesFor('01', 'py')).toHaveLength(1)

  const spaced = store.redo({kataId: '01', lang: 'py', text: stub + ' ', stub, at})
  expect(spaced.archived).toBe(true)
  expect(store.archivesFor('01', 'py')).toHaveLength(2)
  expect(store.mark('01', 'py')?.solves).toBe(0)
  expect(store.redo({kataId: '99', lang: 'py', text: 'x', stub, at}).ok).toBe(false)
  expect(store.redo({kataId: '01', lang: 'py', text: 'again\n', stub, at: 'not-a-date'}).changed).toBe(false)
  expect(store.draft('01', 'py')).toBe(stub)
})

test('a blank passed sheet keeps solvedAt and does not count another solve', () => {
  const store = PracticeStore.open(memory(), ids)
  store.importText(JSON.stringify({
    version: 1,
    katas: {
      '01': {
        drafts: {py: stub, js: 'leave js\n'},
        progress: {
          py: {passed: true, solves: 0, solvedAt: pyAt},
          js: {passed: false, solves: 2, solvedAt: jsAt},
        },
      },
    },
  }), () => true)
  store.reveal('01')
  const result = store.redo({kataId: '01', lang: 'py', text: stub, stub, at})
  expect(result).toEqual({ok: true, archived: false, changed: true})
  expect(store.archivesFor('01', 'py')).toEqual([])
  expect(sheetStatus(store.mark('01', 'py'))).toBe('open')
  expect(store.mark('01', 'py')).toEqual({passed: false, solves: 0, solvedAt: pyAt})
  expect(store.hintDepth('01')).toBe(0)
  expect(store.draft('01', 'js')).toBe('leave js\n')
  expect(store.mark('01', 'js')?.solves).toBe(2)

  store.importText(JSON.stringify({
    version: 1,
    katas: {
      '01': {
        drafts: {py: stub},
        progress: {py: {passed: false, solves: 2, solvedAt: pyAt}},
      },
    },
  }), () => true)
  store.reveal('01')
  store.redo({kataId: '01', lang: 'py', text: stub, stub, at})
  expect(store.archivesFor('01', 'py')).toEqual([])
  expect(sheetStatus(store.mark('01', 'py'))).toBe('solved')
  expect(store.mark('01', 'py')).toEqual({passed: false, solves: 2, solvedAt: pyAt})
  expect(store.hintDepth('01')).toBe(0)
})

test('two rapid redos keep both drafts through export and import', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', draftA)
  store.setDraft('01', 'js', jsStub)
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: true, at: pyAt})
  store.reveal('01')
  store.reveal('01')
  expect(store.redo({kataId: '01', lang: 'py', text: draftA, stub, at, minutes: 12.5}).archived).toBe(true)

  store.setDraft('01', 'py', draftB)
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: false, at: null})
  expect(store.redo({kataId: '01', lang: 'py', text: draftB, stub, at}).archived).toBe(true)
  expect(store.redo({kataId: '01', lang: 'py', text: stub, stub, at}).archived).toBe(false)

  expect(store.mark('01', 'py')).toEqual({passed: false, solves: 1, solvedAt: pyAt})
  expect(sheetStatus(store.mark('01', 'py'))).toBe('solved')
  expect(store.draft('01', 'js')).toBe(jsStub)
  const archived = store.archivesFor('01', 'py')
  expect(archived.map(item => item.source)).toEqual([draftA, draftB])
  expect(archived.map(item => item.at)).toEqual([at, at])
  expect(archived.map(item => item.passed)).toEqual([true, false])
  expect(archived.map(item => item.hints)).toEqual([2, 0])
  expect(archived[0].minutes).toBe(12.5)
  expect(archived[1].minutes).toBeUndefined()
  expect(archiveFileName(archived[0], copiesBefore(archived, 0))).toBe('01-20261219T143954Z.py')
  expect(archiveFileName(archived[1], copiesBefore(archived, 1))).toBe('01-20261219T143954Z-2.py')

  const copy = store.exportText()
  const restored = PracticeStore.open(memory(), ids)
  const imported = restored.importText(copy, () => { throw new Error('empty store should not confirm') })
  expect(imported.outcome).toBe('replaced')
  expect(restored.archivesFor('01', 'py').map(item => item.source)).toEqual([draftA, draftB])
  expect(restored.draft('01', 'py')).toBe(stub)
  expect(restored.mark('01', 'py')?.solves).toBe(1)
  expect(restored.hintDepth('01')).toBe(0)

  const reloaded = PracticeStore.open(saved, ids)
  expect(reloaded.archivesFor('01', 'py').map(item => item.source)).toEqual([draftA, draftB])
})

test('a quota error during redo leaves the stored record and the live draft', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', draftA)
  store.setDraft('02', 'js', 'other\n')
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: true, at: pyAt})
  store.reveal('01')
  const before = store.exportText()
  const stored = saved.values.get(STORAGE_KEY)
  saved.failWrites = 1

  const failed = store.redo({kataId: '01', lang: 'py', text: draftA, stub, at, minutes: 4})
  expect(failed).toEqual({ok: false, archived: false, changed: false})
  expect(store.failure).toBe('quota')
  expect(store.draft('01', 'py')).toBe(draftA)
  expect(store.exportText()).toBe(before)
  expect(store.exportText()).toContain('draft A\\n')
  expect(store.mark('01', 'py')).toEqual({passed: true, solves: 0, solvedAt: pyAt})
  expect(store.hintDepth('01')).toBe(1)
  expect(store.archivesFor('01', 'py')).toEqual([])
  expect(saved.values.get(STORAGE_KEY)).toBe(stored)

  const reloaded = PracticeStore.open(saved, ids)
  expect(reloaded.exportText()).toBe(before)
  expect(reloaded.draft('01', 'py')).toBe(draftA)
  expect(reloaded.mark('01', 'py')?.passed).toBe(true)
  expect(reloaded.mark('01', 'py')?.solves).toBe(0)
  expect(reloaded.hintDepth('01')).toBe(1)
  expect(reloaded.draft('02', 'js')).toBe('other\n')

  const retried = store.redo({kataId: '01', lang: 'py', text: draftA, stub, at})
  expect(retried).toEqual({ok: true, archived: true, changed: true})
  expect(store.failure).toBeNull()
  expect(store.draft('01', 'py')).toBe(stub)
  expect(store.mark('01', 'py')).toEqual({passed: false, solves: 1, solvedAt: pyAt})
  expect(store.archivesFor('01', 'py')).toHaveLength(1)
  expect(PracticeStore.open(saved, ids).archivesFor('01', 'py')[0].source).toBe(draftA)
})

test('a sheet the backup cannot store is not archived', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', draftA)
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: true, at: pyAt})
  const before = store.exportText()
  const stored = saved.values.get(STORAGE_KEY)
  const huge = 'y'.repeat(MAX_DRAFT_CHARS + 1)
  const result = store.redo({kataId: '01', lang: 'py', text: huge, stub, at})
  expect(result).toEqual({ok: false, archived: false, changed: false})
  expect(store.failure).toBe('failed')
  expect(store.draft('01', 'py')).toBe(draftA)
  expect(store.mark('01', 'py')).toEqual({passed: true, solves: 0, solvedAt: pyAt})
  expect(store.exportText()).toBe(before)
  expect(saved.values.get(STORAGE_KEY)).toBe(stored)
  expect(PracticeStore.open(saved, ids).draft('01', 'py')).toBe(draftA)
})

test('disabled storage does not blank a draft that cannot be archived', () => {
  const store = PracticeStore.open(null, ids)
  store.setDraft('01', 'py', draftA)
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: true, at: pyAt})
  store.reveal('01')
  const before = store.exportText()
  const result = store.redo({kataId: '01', lang: 'py', text: draftA, stub, at})
  expect(result.ok).toBe(false)
  expect(store.failure).toBe('disabled')
  expect(store.draft('01', 'py')).toBe(draftA)
  expect(store.mark('01', 'py')).toEqual({passed: true, solves: 0, solvedAt: pyAt})
  expect(store.hintDepth('01')).toBe(1)
  expect(store.exportText()).toBe(before)
})

test('old backups without an archive list still load, and a bad archive does not replace them', () => {
  const saved = memory(JSON.stringify({
    version: 1,
    katas: {'01': {drafts: {py: 'sheet\n'}, progress: {py: {passed: true, solves: 1, solvedAt: pyAt}}}},
  }))
  const store = PracticeStore.open(saved, ids)
  expect(store.failure).toBeNull()
  expect(store.draft('01', 'py')).toBe('sheet\n')
  expect(store.archivesFor('01', 'py')).toEqual([])
  expect(store.hintDepth('01')).toBe(0)
  expect(store.exportText()).not.toContain('"archives"')

  const before = store.exportText()
  const bad = [
    {version: 1, katas: {}, archives: {kata: '01'}},
    {version: 1, katas: {}, archives: [{kata: '99', lang: 'py', at, source: 'x', passed: true, hints: 0}]},
    {version: 1, katas: {}, archives: [{kata: '01', lang: 'py', at, source: 'x', passed: true, hints: 4}]},
    {version: 1, katas: {}, archives: [{kata: '01', lang: 'py', at, source: 'x', passed: true, hints: 0, file: 'secret.py'}]},
    {version: 1, katas: {}, archives: [{kata: '01', lang: 'py', at, source: 'x', passed: true, hints: 0, minutes: -1}]},
  ]
  for (const payload of bad) {
    expect(store.importText(JSON.stringify(payload), () => true).outcome).toBe('rejected')
    expect(store.exportText()).toBe(before)
  }

  let calls = 0
  const incoming = JSON.stringify({
    version: 1,
    katas: {},
    archives: [{kata: '01', lang: 'js', at, source: 'archived js\n', passed: false, hints: 0}],
  })
  expect(store.importText(incoming, () => {
    calls += 1
    return false
  }).outcome).toBe('cancelled')
  expect(calls).toBe(1)
  expect(store.draft('01', 'py')).toBe('sheet\n')
  expect(store.importText(incoming, () => true).outcome).toBe('replaced')
  expect(store.draft('01', 'py')).toBeUndefined()
  expect(store.archivesFor('01', 'js')[0].source).toBe('archived js\n')

  store.clear('01', 'py')
  expect(store.archivesFor('01', 'js')).toHaveLength(1)
})

test('download names keep the first stamp and the collision suffix', () => {
  const archive: Archive = {kata: '01', lang: 'py', at, source: 'a', passed: false, hints: 0}
  const pair = [archive, {...archive, source: 'b'}]
  expect(copiesBefore(pair, 0)).toBe(0)
  expect(copiesBefore(pair, 1)).toBe(1)
  expect(archiveFileName(pair[0], 0)).toBe('01-20261219T143954Z.py')
  expect(archiveFileName(pair[1], 1)).toBe('01-20261219T143954Z-2.py')
  expect(attemptLabel({...archive, lang: 'js', passed: false, hints: 0}, 2)).toBe('2  2026-12-19 14:39  failed  0 hints')
})
