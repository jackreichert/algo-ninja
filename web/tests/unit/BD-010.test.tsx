import {expect, test} from 'vitest'
import {renderToStaticMarkup} from 'react-dom/server'
import {STORAGE_KEY} from '../../src/practice/backup'
import {PracticeStore, type StoragePort} from '../../src/practice/storage'
import {Markdown} from '../../src/practice/lessons/markdown'
import {CourseExtractError, extractCourse, extractFollowups, splitHints} from '../../src/practice/lessons/sections'

const ids = new Set(['01', '02'])
const hints = '# Hints\n\n## 1\nFirst.\n\n## 2\nSecond.\n\n## 3\nThird.\n'
const walk = [
  '# Walk',
  '',
  '![Sort](sort.gif)',
  '',
  '## Follow-ups',
  '',
  '- See [the drill](../../../lessons/the-drill.md).',
  '',
  '## Next',
  '',
  'SECRET-WALK',
  '',
].join('\n')

function memory(seed?: string): StoragePort & {values: Map<string, string>} {
  const values = new Map<string, string>()
  if (seed !== undefined) values.set(STORAGE_KEY, seed)
  return {
    values,
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value) },
  }
}

test('numbered hints and follow-ups match the CLI split', () => {
  expect(splitHints(hints)).toEqual(['First.', 'Second.', 'Third.'])
  expect(splitHints('## 3\nThird.\n\n## 1\nFirst.\n\n## 2\nSecond.\n')).toEqual(['First.', 'Second.', 'Third.'])
  expect(splitHints('# Hints\n\n## 1\nFirst.\n\n## 1\nReplaced.\n\n## 2\nSecond.\n\n## 3\nThird.\n')[0]).toBe('Replaced.')
  expect(extractFollowups(walk)).toBe('- See [the drill](../../../lessons/the-drill.md).')
  expect(extractFollowups('no heading')).toBe('')
  expect(extractFollowups('# T\n\n## Follow-ups\n\n- Only.\n')).toBe('- Only.')
  expect(() => splitHints('# Hints\n')).toThrow(CourseExtractError)
  expect(() => splitHints('# Hints\n\n## 1\nFirst.\n\n## 2\nSecond.\n')).toThrow(CourseExtractError)
  expect(() => splitHints(`${hints}\n## 4\nExtra.\n`)).toThrow(CourseExtractError)
})

test('lesson rewrite keeps the walkthrough out of the follow-up slice', () => {
  const course = extractCourse({
    lessons: {
      'the-drill': '# The drill\n\nSee [the sheet](write-the-sheet.md).\n',
      'write-the-sheet': '# Write the sheet\n',
    },
    katas: [{slug: 'sample', hints, walkthrough: walk}],
  })
  const item = course.katas[0]
  expect(item.followups).not.toContain('SECRET-WALK')
  expect(item.followupsMarkdown).toContain('](#/lessons/the-drill)')
  expect(item.followupsMarkdown).not.toContain('SECRET-WALK')
  expect(item.lesson).toContain('SECRET-WALK')
  expect(item.lesson).toContain('](media/sample/sort.gif)')
  expect(course.lessons['the-drill']).toContain('](#/lessons/write-the-sheet)')
  const raw = '[a](javascript:alert(1)) [b](https://example.com/a) [c](../system-designs/principles.md)'
  expect(extractCourse({
    lessons: {},
    katas: [{slug: 'sample', hints, walkthrough: `# T\n\n## Follow-ups\n\n${raw}\n`}],
  }).katas[0].followupsMarkdown).toContain(raw)
})

test('hint depth is per kata, survives drafts, and stays out of empty backups', () => {
  const saved = memory()
  const store = PracticeStore.open(saved, ids)
  store.setDraft('01', 'py', 'py only\n')
  store.setDraft('01', 'js', 'js only\n')
  expect(store.exportText()).not.toContain('"hints"')
  store.reveal('01')
  store.reveal('01')
  store.recordRun('01', 'py', {kind: 'single', current: true, complete: true, passed: true, at: '2026-12-19T01:02:03+00:00'})
  store.setDraft('01', 'js', 'still js\n')
  const reloaded = PracticeStore.open(saved, ids)
  expect(reloaded.hintDepth('01')).toBe(2)
  expect(reloaded.hintDepth('02')).toBe(0)
  expect(reloaded.draft('01', 'py')).toBe('py only\n')
  expect(reloaded.draft('01', 'js')).toBe('still js\n')
  expect(reloaded.mark('01', 'py')?.passed).toBe(true)
  expect(reloaded.mark('01', 'js')).toBeUndefined()
  reloaded.reveal('02')
  expect(reloaded.hintDepth('01')).toBe(2)
  expect(reloaded.hintDepth('02')).toBe(1)
  reloaded.reveal('02')
  reloaded.reveal('02')
  reloaded.reveal('02')
  expect(reloaded.hintDepth('02')).toBe(3)

  const old = PracticeStore.open(memory(JSON.stringify({
    version: 1,
    katas: {'01': {drafts: {py: 'sheet\n'}}},
  })), ids)
  expect(old.hintDepth('01')).toBe(0)
  expect(old.draft('01', 'py')).toBe('sheet\n')
  expect(store.importText(JSON.stringify({
    version: 1,
    hints: {'01': 4},
    katas: {},
  }), () => true).outcome).toBe('rejected')
})

test('markdown keeps raw html inert and allows only reviewed urls', () => {
  const html = renderToStaticMarkup(<Markdown source={[
    '<script>alert(1)</script>',
    '',
    'Use a < b.',
    '',
    '[go](javascript:alert(1))',
    '',
    '[docs](https://example.com/a)',
    '',
    '[drill](#/lessons/the-drill)',
    '',
    '![Sort](media/bubble-sort/sort.gif)',
    '',
    '![](https://example.com/a.gif)',
    '',
    '[local](../system-designs/principles.md)',
  ].join('\n')} />)
  expect(html).not.toContain('<script')
  expect(html).toContain('&lt;script&gt;')
  expect(html).toContain('a &lt; b')
  expect(html).not.toContain('javascript:')
  expect(html).toContain('href="https://example.com/a"')
  expect(html).toContain('rel="noreferrer"')
  expect(html).toContain('href="#/lessons/the-drill"')
  expect(html).toMatch(/src="\/(?:algo-dojo\/)?media\/bubble-sort\/sort\.gif"/)
  expect(html).not.toContain('example.com/a.gif')
  expect(html).not.toContain('system-designs')
  expect(html).toContain('>local<')
})
