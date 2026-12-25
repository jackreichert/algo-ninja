import {execFileSync} from 'node:child_process'
import {existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {expect, test} from 'vitest'
import {Markdown} from '../../src/practice/lessons/markdown'
import {readIndex} from '../../src/reader/load'
import {answerAnchor, designRoute} from '../../src/reader/route'
import {systemDesignPath} from '../../src/route'

const web = join(dirname(fileURLToPath(import.meta.url)), '../..')
const script = join(web, 'scripts/system-designs/publish.py')
const course = join(web, '../system-designs')

function publish(root: string, dest: string) {
  return execFileSync('python3', [script, root, dest], {cwd: web, encoding: 'utf8'})
}

function walk(dir: string): string[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
}

test('closed details omit the open attribute', () => {
  expect(renderToStaticMarkup(createElement('details', {open: false}, 'closed'))).toBe('<details>closed</details>')
  expect(renderToStaticMarkup(createElement('details', {open: true}, 'open'))).toBe('<details open="">open</details>')
})

test('reader hashes stay links and a script fixture stays text', () => {
  const html = renderToStaticMarkup(<Markdown source={[
    '## Decision review',
    '',
    '<script>alert(1)</script>',
    '',
    '<img src="x" onerror="alert(1)">',
    '',
    '[review](#answer/decision-review)',
    '',
    '[principles](#/system-design/page/principles)',
    '',
    '[case](#/system-design/01-algoexpert)',
    '',
    '[go](javascript:alert(1))',
  ].join('\n')} />)
  expect(html).toContain('<h3 id="decision-review">')
  expect(html).toContain('href="#answer/decision-review"')
  expect(html.includes(`href="${systemDesignPath('page/principles')}"`)).toBe(__FLAGS__.systemDesign)
  expect(html.includes(`href="${systemDesignPath('01-algoexpert')}"`)).toBe(__FLAGS__.systemDesign)
  expect(html).not.toContain('<script')
  expect(html).not.toContain('<img')
  expect(html).not.toContain('javascript:')
  expect(html).toContain('&lt;script&gt;')
})

test('routes keep the question and the answer anchor apart', () => {
  expect(designRoute('/algo-dojo/system-design')).toEqual({kind: 'index'})
  expect(designRoute('/algo-dojo/system-design/01-algoexpert')).toEqual({kind: 'question', slug: '01-algoexpert'})
  expect(designRoute('/algo-dojo/system-design/page/principles')).toEqual({kind: 'page', slug: 'principles'})
  expect(designRoute('/algo-dojo/system-design/page/readme/extra')).toEqual({kind: 'missing'})
  expect(answerAnchor('#answer/decision-review')).toBe('decision-review')
  expect(answerAnchor('#answer')).toBeNull()
  expect(answerAnchor('/algo-dojo/system-design/01-algoexpert')).toBeUndefined()
  expect(readIndex({
    questions: [{slug: '01-sample', title: 'Sample', excerpt: 'Ask.', markdown: 'hidden'}],
    pages: [{slug: 'principles', title: 'Principles'}],
  }).questions).toEqual([{slug: '01-sample', title: 'Sample', excerpt: 'Ask.'}])
})

test('an incomplete pair fails and json siblings are not reader content', () => {
  const root = mkdtempSync(join(tmpdir(), 'designs-'))
  try {
    const source = join(root, 'system-designs')
    const sample = join(source, '01-sample')
    const extra = join(source, '02-extra')
    mkdirSync(sample, {recursive: true})
    mkdirSync(join(extra, 'fixtures'), {recursive: true})
    writeFileSync(join(sample, 'question.md'), [
      '# Sample',
      '',
      'See the [guide](../README.md) and the [review](answers.md#decision-review).',
      '',
      '<script>bad()</script>',
      '',
      '![x](../README.md)',
      '',
      '```',
      '[keep](answers.md#decision-review)',
      '```',
      '',
    ].join('\n'))
    writeFileSync(join(source, 'README.md'), '# Guide\n\nOpen the [case](01-sample/question.md).\n')
    writeFileSync(join(extra, 'exercise.json'), '{"secret":"JSON-ONLY-MARKER"}\n')
    const dest = join(root, 'out')
    let missingAnswer = false
    try {
      publish(source, dest)
    } catch (error) {
      missingAnswer = true
      const stderr = String((error as {stderr?: string}).stderr)
      expect(stderr).toContain('incomplete system-design pair 01-sample: missing answers.md')
    }
    expect(missingAnswer).toBe(true)
    expect(existsSync(dest)).toBe(false)

    writeFileSync(join(sample, 'answers.md'), '# Sample answers\n\nANSWER-MARKER\n\n## Decision review\n\nKept closed.\n')
    mkdirSync(join(source, '03-lonely'))
    writeFileSync(join(source, '03-lonely/answers.md'), '# Lonely\n')
    let missingQuestion = false
    try {
      publish(source, dest)
    } catch (error) {
      missingQuestion = true
      expect(String((error as {stderr?: string}).stderr)).toContain('incomplete system-design pair 03-lonely: missing question.md')
    }
    expect(missingQuestion).toBe(true)
    rmSync(join(source, '03-lonely'), {recursive: true})

    const output = publish(source, dest)
    expect(output).toContain('system-design pairs: 1')
    const index = JSON.parse(readFileSync(join(dest, 'index.json'), 'utf8')) as {
      questions: {slug: string, title: string, excerpt: string}[]
      pages: {slug: string}[]
    }
    expect(index.questions).toEqual([{slug: '01-sample', title: 'Sample', excerpt: 'See the guide and the review.'}])
    expect(index.pages.map(page => page.slug)).toEqual(['readme'])
    expect(JSON.stringify(index)).not.toContain('ANSWER-MARKER')
    expect(JSON.stringify(index)).not.toContain('JSON-ONLY-MARKER')
    const published = JSON.parse(readFileSync(join(dest, 'questions/01-sample.json'), 'utf8')) as {markdown: string}
    const answers = readFileSync(join(sample, 'answers.md'), 'utf8')
    expect(published.markdown.includes(answers)).toBe(false)
    expect(published.markdown).toContain('[guide](/system-design/page/readme)')
    expect(published.markdown).toContain('[review](#answer/decision-review)')
    expect(published.markdown).toContain('[keep](answers.md#decision-review)')
    expect(published.markdown).toContain('![x](../README.md)')
    expect(published.markdown).not.toContain('[guide](../README.md)')
    expect(walk(dest).some(path => path.endsWith('exercise.json'))).toBe(false)
    const html = renderToStaticMarkup(<Markdown source={published.markdown} />)
    expect(html).not.toContain('<script')
    expect(html).toContain('&lt;script&gt;')
    expect(html).toContain('href="#answer/decision-review"')
    expect(html).not.toContain('href="../README.md"')
  } finally {
    rmSync(root, {recursive: true, force: true})
  }
})

test('published questions match the source pairs', () => {
  const dest = mkdtempSync(join(tmpdir(), 'designs-real-'))
  try {
    const output = publish(course, dest)
    const names = readdirSync(course, {withFileTypes: true})
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .filter(name => existsSync(join(course, name, 'question.md')) || existsSync(join(course, name, 'answers.md')))
    const incomplete = names.filter(name => {
      const hasQuestion = existsSync(join(course, name, 'question.md'))
      const hasAnswers = existsSync(join(course, name, 'answers.md'))
      return hasQuestion !== hasAnswers
    })
    expect(incomplete).toEqual([])
    const index = JSON.parse(readFileSync(join(dest, 'index.json'), 'utf8')) as {
      questions: {slug: string, title: string, excerpt: string, markdown?: string}[]
    }
    expect(output).toContain(`system-design pairs: ${names.length}`)
    expect(index.questions.map(question => question.slug)).toEqual(names.sort())
    for (const question of index.questions) {
      expect(question.markdown).toBeUndefined()
      const answers = readFileSync(join(course, question.slug, 'answers.md'), 'utf8')
      const questionFile = readFileSync(join(dest, 'questions', `${question.slug}.json`), 'utf8')
      const indexFile = readFileSync(join(dest, 'index.json'), 'utf8')
      expect(answers.trim().length).toBeGreaterThan(0)
      expect(questionFile.includes(answers)).toBe(false)
      expect(indexFile.includes(answers)).toBe(false)
      expect(question.excerpt.length).toBeGreaterThan(0)
      expect(statSync(join(dest, 'answers', `${question.slug}.json`)).isFile()).toBe(true)
    }
    expect(walk(dest).some(path => path.endsWith('exercise.json') || path.endsWith('rubric.json'))).toBe(false)
    const first = JSON.parse(readFileSync(join(dest, 'questions/01-algoexpert.json'), 'utf8')) as {markdown: string}
    expect(first.markdown).toContain('/system-design/page/principles')
    expect(first.markdown).toContain('#answer/decision-review')
    expect(first.markdown).not.toContain('](answers.md')
    expect(first.markdown).not.toContain('](../principles.md)')
    const readme = JSON.parse(readFileSync(join(dest, 'pages/readme.json'), 'utf8')) as {markdown: string}
    expect(readme.markdown).toContain('https://www.algoexpert.io/systems/questions')
    expect(readme.markdown).toContain('https://www.hellointerview.com/practice/system-design')
    expect(readme.markdown).toContain('https://bytebytego.com/courses/system-design-interview')
    expect(readme.markdown).toContain('The wording and the planning numbers in this course are original.')
    expect(readme.markdown).toContain('[principles guide](/system-design/page/principles)')
  } finally {
    rmSync(dest, {recursive: true, force: true})
  }
})
