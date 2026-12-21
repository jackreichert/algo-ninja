import {EditorState} from '@codemirror/state'
import {indentUnit} from '@codemirror/language'
import {history, isolateHistory, undo, redo, indentLess, indentMore, insertNewlineAndIndent} from '@codemirror/commands'
import {javascriptLanguage} from '@codemirror/lang-javascript'
import {pythonLanguage} from '@codemirror/lang-python'
import {classHighlighter, highlightTree} from '@lezer/highlight'
import type {Language} from '../../session'

const languages = {js: javascriptLanguage, py: pythonLanguage}
export const widths = {js: 2, py: 4}

export function highlight(text: string, lang: Language) {
  const tokens: {start: number, text: string, style: string}[] = []
  let offset = 0
  function push(end: number, style = '') {
    if (offset < end) tokens.push({start: offset, text: text.slice(offset, end), style})
    offset = end
  }
  highlightTree(languages[lang].parser.parse(text), classHighlighter, (from, to, style) => {
    push(from)
    push(to, style)
  })
  push(text.length)
  return tokens
}

export type Edit = {text: string, start: number, end: number}

export function edit(lang: Language, text: string, start: number, end: number, key: string, shift: boolean): Edit | null {
  const width = widths[lang]
  function replace(value: string, anchor = start + value.length, head = anchor, from = start, to = end) {
    return {text: text.slice(0, from) + value + text.slice(to), start: anchor, end: head}
  }
  const left = text.slice(text.lastIndexOf('\n', start - 1) + 1, start)
  const pairs: Record<string, string> = {'(': ')', '[': ']', '{': '}'}
  if (Object.hasOwn(pairs, key) && (start !== end || !/[\w]/.test(text[end] ?? ''))) {
    return replace(key + text.slice(start, end) + pairs[key], start + 1, end + 1)
  }
  if (start === end && [')', ']', '}'].includes(key) && text[start] === key) {
    return {text, start: start + 1, end: start + 1}
  }
  if (key === 'Backspace' && start === end && start > 0) {
    if (text[start] && pairs[text[start - 1]] === text[start]) return replace('', start - 1, start - 1, start - 1, start + 1)
    if (/^ +$/.test(left)) {
      const at = start - (left.length % width || width)
      return replace('', at, at, at)
    }
  }
  if (key !== 'Tab' && key !== 'Enter') return null
  if (key === 'Tab' && !shift && start === end) return replace(' '.repeat(width - left.length % width))
  const state = EditorState.create({
    doc: text, selection: {anchor: start, head: end},
    extensions: [languages[lang], indentUnit.of(' '.repeat(width)), EditorState.tabSize.of(width)],
  })
  let result: Edit = {text, start, end}
  const command = key === 'Enter' ? insertNewlineAndIndent : shift ? indentLess : indentMore
  command({state, dispatch(transaction) {
    const range = transaction.state.selection.main
    result = {text: transaction.newDoc.toString(), start: range.from, end: range.to}
  }})
  return result
}


// Keep undo boundaries consistent across engines, including WebKit, which can
// otherwise group formatting and the preceding typing into a single undo.
export function historyFor(doc: string) {
  return EditorState.create({doc, extensions: [history()]})
}

export function record(state: EditorState, next: Edit, separate: boolean) {
  const before = state.doc.toString()
  if (next.text === before) return state
  let start = 0, tail = 0
  while (start < before.length && before[start] === next.text[start]) start++
  while (tail < Math.min(before.length, next.text.length) - start &&
    before[before.length - tail - 1] === next.text[next.text.length - tail - 1]) tail++
  const insert = next.text.slice(start, next.text.length - tail)
  const position = separate ? state.selection.main.head : before.length - tail
  const selected = state.update({selection: {anchor: position}}).state
  return selected.update({
    changes: {from: start, to: before.length - tail, insert},
    selection: {anchor: next.start, head: next.end},
    annotations: separate ? isolateHistory.of('full') : undefined,
    userEvent: separate ? 'input' : insert ? 'input.type' : 'delete.backward',
  }).state
}

export function moveHistory(state: EditorState, forward: boolean) {
  let result = state
  const command = forward ? redo : undo
  command({state, dispatch: tr => { result = tr.state }})
  return result
}
