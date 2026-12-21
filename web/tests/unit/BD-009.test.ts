import {expect, test} from 'vitest'
import {STORAGE_KEY} from '../../src/practice/backup'
import {sheetStatus, utcStamp, type RunResult} from '../../src/practice/progress'
import {PracticeStore, type StoragePort} from '../../src/practice/storage'

const ids = new Set(['01', '02'])
const pyAt = '2026-12-19T01:02:03+00:00'
const jsAt = '2026-12-18T04:05:06+00:00'
const later = '2026-12-19T09:00:00+00:00'
const sheet = 'def phrase_palindrome(text):\n    """\n    </script><script>alert(1)</script>\n    """\n    return True\n'

function memory(seed?: string): StoragePort & {values: Map<string, string>} {
  const values = new Map<string, string>()
  if (seed !== undefined) values.set(STORAGE_KEY, seed)
  return {
    values,
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value) },
  }
}

function single(passed: boolean, at: string | null, patch: Partial<RunResult> = {}): RunResult {
  return {kind: 'single', current: true, complete: true, passed, at, ...patch}
}

test('utc stamp matches the stored solve time', () => {
  expect(utcStamp(new Date('2026-12-19T03:04:05Z'))).toBe('2026-12-19T03:04:05+00:00')
})

test('pass then fail stays open, keeps the timestamp, and leaves the other language', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', 'py only\n')
  store.setDraft('01', 'js', 'js only\n')
  store.recordRun('01', 'js', single(true, jsAt))
  store.recordRun('01', 'py', single(true, pyAt))
  expect(sheetStatus(store.mark('01', 'py'))).toBe('solved')
  expect(store.mark('01', 'py')?.solves).toBe(0)

  store.recordRun('01', 'py', single(false, later))
  const reloaded = PracticeStore.open(saved, ids)
  expect(sheetStatus(reloaded.mark('01', 'py'))).toBe('open')
  expect(reloaded.mark('01', 'py')).toEqual({passed: false, solves: 0, solvedAt: pyAt})
  expect(reloaded.mark('01', 'js')).toEqual({passed: true, solves: 0, solvedAt: jsAt})
  expect(reloaded.draft('01', 'py')).toBe('py only\n')
  expect(reloaded.draft('01', 'js')).toBe('js only\n')
  const savedKeys = Object.keys(JSON.parse(reloaded.exportText()).katas['01'].progress.py)
  expect(savedKeys).toEqual(['passed', 'solves', 'solvedAt'])
})

test('an archived solve stays solved after a later failure', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  const seeded = store.importText(JSON.stringify({
    version: 1,
    katas: {
      '01': {
        drafts: {py: 'py sheet\n', js: 'js sheet\n'},
        progress: {
          py: {passed: true, solves: 2, solvedAt: pyAt},
          js: {passed: false, solves: 1, solvedAt: jsAt},
        },
      },
    },
  }), () => true)
  expect(seeded.outcome).toBe('replaced')
  store.recordRun('01', 'py', single(false, later))
  const reloaded = PracticeStore.open(saved, ids)
  expect(sheetStatus(reloaded.mark('01', 'py'))).toBe('solved')
  expect(reloaded.mark('01', 'py')).toEqual({passed: false, solves: 2, solvedAt: pyAt})
  expect(reloaded.mark('01', 'js')).toEqual({passed: false, solves: 1, solvedAt: jsAt})
  expect(sheetStatus(reloaded.mark('01', 'js'))).toBe('solved')
  expect(reloaded.draft('01', 'js')).toBe('js sheet\n')
})

test('clear drops the mark, count, and timestamp instead of keeping an archived solve', () => {
  const store = PracticeStore.open(memory(), ids)
  store.importText(JSON.stringify({
    version: 1,
    katas: {
      '01': {
        drafts: {py: 'keep the sheet\n'},
        progress: {
          py: {passed: true, solves: 2, solvedAt: pyAt},
          js: {passed: true, solves: 1, solvedAt: jsAt},
        },
      },
    },
  }), () => true)
  store.clear('01', 'py')
  expect(sheetStatus(store.mark('01', 'py'))).toBe('open')
  expect(store.mark('01', 'py')).toBeUndefined()
  expect(store.draft('01', 'py')).toBe('keep the sheet\n')
  expect(store.mark('01', 'js')).toEqual({passed: true, solves: 1, solvedAt: jsAt})
})

test('a multiline backup round trip restores text without executing it', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', sheet)
  store.setDraft('02', 'js', 'other\nline')
  store.recordRun('01', 'py', single(true, pyAt))
  const copy = store.exportText()
  expect(copy).toContain('\\n')
  expect(copy).not.toContain('"console"')
  expect(copy).not.toContain('"logs"')
  expect(copy).not.toContain('"archives"')

  const restored = PracticeStore.open(memory(), ids)
  const result = restored.importText(copy, () => { throw new Error('empty store should not confirm') })
  expect(result.outcome).toBe('replaced')
  expect(restored.draft('01', 'py')).toBe(sheet)
  expect(restored.draft('02', 'js')).toBe('other\nline')
  expect(restored.mark('01', 'py')).toEqual({passed: true, solves: 0, solvedAt: pyAt})

  const reloaded = PracticeStore.open(saved, ids)
  expect(reloaded.draft('01', 'py')).toBe(sheet)
  expect(reloaded.mark('01', 'py')?.solvedAt).toBe(pyAt)
})

test('a cancelled overwrite leaves both languages in place', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('02', 'js', 'other language\n')
  store.recordRun('02', 'py', single(true, pyAt))
  const before = store.exportText()
  const stored = saved.values.get(STORAGE_KEY)
  let calls = 0
  const result = store.importText(JSON.stringify({
    version: 1,
    katas: {'01': {drafts: {py: 'replacement\n'}}, '02': {drafts: {js: 'changed\n'}}},
  }), () => {
    calls += 1
    return false
  })
  expect(calls).toBe(1)
  expect(result.outcome).toBe('cancelled')
  expect(store.exportText()).toBe(before)
  expect(saved.values.get(STORAGE_KEY)).toBe(stored)
  expect(store.draft('02', 'js')).toBe('other language\n')
  expect(store.mark('02', 'py')?.passed).toBe(true)
  expect(store.draft('01', 'py')).toBeUndefined()
})

test('a bad version or malformed backup does not replace saved state', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'js', 'keep\n')
  const before = store.exportText()
  const bad = [
    {version: 2, katas: {}},
    {version: '1', katas: {}},
    {katas: {}},
    {version: 1, logs: ['console'], katas: {}},
    {version: 1, katas: {'99': {drafts: {py: 'x'}}}},
    {version: 1, katas: {'01': {drafts: {py: 1}}}},
    {version: 1, katas: {'01': {drafts: {rb: 'x'}}}},
    {version: 1, katas: {'01': {progress: {py: {passed: true, solves: 0}}}}},
    {version: 1, katas: {'01': {progress: {py: {passed: false, solves: true}}}}},
    {version: 1, katas: {'01': {progress: {py: {passed: false, solves: 1, solvedAt: '2026-12-19T00:00:00+01:00'}}}}},
    {version: 1, katas: {'01': {drafts: {py: 'ok'}, console: ['line'], rows: [{id: 'a', passed: true}]}}},
  ]
  for (const payload of bad) {
    let calls = 0
    const result = store.importText(JSON.stringify(payload), () => {
      calls += 1
      return true
    })
    expect(result.outcome).toBe('rejected')
    expect(calls).toBe(0)
    expect(store.exportText()).toBe(before)
  }
  expect(store.importText('{', () => true).reason).toBe('json')
  expect(store.importText(JSON.stringify({version: 2, katas: {}}), () => true).reason).toBe('version')
  expect(store.importText('{"version":1,"katas":{"__proto__":{"drafts":{"py":"x"}}}}', () => true).outcome).toBe('rejected')
  expect(store.exportText()).toBe(before)

  const broken = memory('{')
  const kept = PracticeStore.open(broken, ids)
  kept.setDraft('01', 'py', 'edit\n')
  expect(kept.failure).toBe('failed')
  expect(kept.draft('01', 'py')).toBe('edit\n')
  expect(kept.exportText()).toContain('edit\\n')
  expect(broken.values.get(STORAGE_KEY)).toBe('{')

  const foreign = memory(JSON.stringify({version: 2, katas: {'01': {drafts: {py: 'future'}}}}))
  const blocked = PracticeStore.open(foreign, ids)
  blocked.setDraft('01', 'py', 'local edit\n')
  expect(blocked.failure).toBe('blocked')
  expect(blocked.draft('01', 'py')).toBe('local edit\n')
  expect(foreign.values.get(STORAGE_KEY)).toContain('future')
  expect(blocked.exportText()).toContain('local edit\\n')
})

test('disabled storage keeps the draft editable and downloadable', () => {
  let writes = 0
  const store = PracticeStore.open({
    getItem() { throw new Error('SecurityError') },
    setItem() { writes += 1; throw new Error('SecurityError') },
  }, ids)
  expect(store.failure).toBe('disabled')
  store.setDraft('01', 'js', 'let value = 1\nlet next = 2\n')
  store.setDraft('01', 'js', 'let value = 3\n')
  expect(writes).toBe(0)
  expect(store.draft('01', 'js')).toBe('let value = 3\n')
  expect(store.exportText()).toContain('let value = 3\\n')
  expect(store.failure).toBe('disabled')
})

test('a full quota keeps the newer draft editable and downloadable', () => {
  const values = new Map<string, string>()
  const store = PracticeStore.open({
    getItem: key => values.get(key) ?? null,
    setItem() {
      const error = new Error('full')
      error.name = 'QuotaExceededError'
      throw error
    },
  }, ids)
  store.setDraft('01', 'py', 'first\n')
  expect(store.failure).toBe('quota')
  store.setDraft('01', 'py', 'second\nline')
  expect(store.draft('01', 'py')).toBe('second\nline')
  expect(store.exportText()).toContain('second\\nline')
  expect(values.size).toBe(0)

  const coded = new Map<string, string>()
  const byCode = PracticeStore.open({
    getItem: key => coded.get(key) ?? null,
    setItem() {
      throw {name: 'Error', code: 22}
    },
  }, ids)
  byCode.setDraft('02', 'js', 'still here\n')
  expect(byCode.failure).toBe('quota')
  expect(byCode.draft('02', 'js')).toBe('still here\n')
  expect(byCode.exportText()).toContain('still here\\n')
})

test('example, stale, partial, suite, and grade runs do not change a solved kata', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', 'solved sheet\n')
  store.recordRun('01', 'py', single(true, pyAt))
  store.recordRun('01', 'js', single(true, jsAt))
  const before = saved.values.get(STORAGE_KEY)
  const untouched: RunResult[] = [
    {kind: 'example', current: true, complete: true, passed: true, at: later},
    {kind: 'example', current: true, complete: false, passed: null, at: null},
    {kind: 'suite', current: true, complete: true, passed: true, at: later},
    {kind: 'grade', current: true, complete: true, passed: false, at: later},
    {kind: 'single', current: false, complete: true, passed: false, at: later},
    {kind: 'single', current: true, complete: false, passed: false, at: null},
    {kind: 'single', current: true, complete: true, passed: true, at: 'not-a-date'},
  ]
  for (const run of untouched) store.recordRun('01', 'py', run)
  expect(saved.values.get(STORAGE_KEY)).toBe(before)
  expect(store.mark('01', 'py')).toEqual({passed: true, solves: 0, solvedAt: pyAt})
  expect(store.mark('01', 'js')).toEqual({passed: true, solves: 0, solvedAt: jsAt})
  expect(store.draft('01', 'py')).toBe('solved sheet\n')
  expect(store.exportText()).not.toContain('stdout')
})
