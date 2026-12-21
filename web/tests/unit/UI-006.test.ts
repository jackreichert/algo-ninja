import {expect, test} from 'vitest'
import {consoleModel, levelFor, pieces} from '../../src/ui/console/model'

test('groups setup, tests, and examples without mixing a later run into the previous one', () => {
  const {groups, truncated} = consoleModel([
    'setup · log  ready\n',
    'setup · stdout  hello',
    ' world\n',
    'test_examples · warn  be careful\n',
    'digits matter across punctuation · error  Error: bad\n',
    'example · log  arg again\n',
    'example · expected  True\n',
    'Output limit reached. Tests continue.',
  ])
  expect(truncated).toBe('Output limit reached. Tests continue.')
  expect(groups.map(group => group.title)).toEqual([
    'Setup',
    'Test test_examples',
    'Test digits matter across punctuation',
    'Example',
  ])
  expect(groups[0].entries.map(entry => [entry.channel, entry.text])).toEqual([
    ['log', 'ready\n'],
    ['stdout', 'hello world\n'],
  ])
  expect(groups[1].entries[0].level).toBe('Warning')
  expect(groups[2].entries[0].level).toBe('Error')
  expect(groups[3].entries.map(entry => entry.channel)).toEqual(['log', 'expected'])
})

test('labels warnings, errors, and tracebacks from the text, including a split stream', () => {
  expect(levelFor('warn', 'be careful')).toBe('Warning')
  expect(levelFor('error', 'bad')).toBe('Error')
  expect(levelFor('stderr', 'marker')).toBeUndefined()
  expect(levelFor('stderr', 'ValueError: boom')).toBe('Error')
  const traceback = 'Traceback (most recent call last):\n  File "solution.py", line 2, in phrase_palindrome\nValueError: boom\n'
  expect(levelFor('stderr', 'Traceback (most recent call last):\n')).toBe('Traceback')
  const {groups} = consoleModel([
    'test_examples · stderr  Traceback (most recent call last):',
    '\n  File "solution.py", line 2, in phrase_palindrome\nValueError: boom\n',
  ])
  expect(groups[0].entries).toHaveLength(1)
  expect(groups[0].entries[0].text).toBe(traceback)
  expect(groups[0].entries[0].level).toBe('Traceback')
  expect(levelFor('stderr', 'Error: bad\n    at phrasePalindrome (blob:1:1)')).toBe('Traceback')
})

test('snapshot text is the preview already received', () => {
  const array = '[<b>alpha</b>, {n: 1}]'
  const object = '{name: <tag>, self: null}'
  const table = '[{a: 1, b: 2}]'
  expect(pieces('log', array)).toEqual([{type: 'array', text: array}])
  expect(pieces('log', `Checking: ${object}`)).toEqual([
    {type: 'text', text: 'Checking: '},
    {type: 'object', text: object},
  ])
  expect(pieces('table', table + '\n')).toEqual([{type: 'table', text: table + '\n'}])
  expect(pieces('log', '{fn: [Function], loop: null}').map(part => part.type)).toEqual(['object'])
  expect(pieces('log', 'Output limit reached.')).toEqual([{type: 'text', text: 'Output limit reached.'}])
  expect(pieces('log', '[Function]')).toEqual([{type: 'text', text: '[Function]'}])
  expect(pieces('log', '{self: [Circular]}')[0]).toEqual({type: 'object', text: '{self: [Circular]}'})
  expect(pieces('log', 'while (true) {}')).toEqual([{type: 'text', text: 'while (true) {}'}])
  expect(pieces('log', '{}')).toEqual([{type: 'text', text: '{}'}])
  expect(pieces('log', '[]')).toEqual([{type: 'text', text: '[]'}])
  expect(pieces('log', '[1]')).toEqual([{type: 'array', text: '[1]'}])
  expect(pieces('log', '{n: 1}')).toEqual([{type: 'object', text: '{n: 1}'}])
})

test('unterminated streams stay within their case and channel', () => {
  const {groups} = consoleModel([
    {group: 'test_group', caseIndex: 0, channel: 'stdout', text: 'a'},
    {group: 'test_group', caseIndex: 0, channel: 'stdout', text: 'b'},
    {group: 'test_group', caseIndex: 1, channel: 'stdout', text: 'c'},
    {group: 'test_group', caseIndex: 1, channel: 'stderr', text: 'AssertionError'},
    {group: 'test_next', channel: 'stdout', text: 'd'},
  ])
  expect(groups.map(group => group.caseIndex)).toEqual([0, 1, undefined])
  expect(groups.map(group => group.entries.map(entry => entry.text))).toEqual([
    ['ab'], ['c', 'AssertionError'], ['d'],
  ])
})
