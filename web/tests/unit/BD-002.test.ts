import { expect, test } from 'vitest'
import { validResults } from '../../src/protocol'

const row = { id: 'a', passed: true }
test('requires exactly one boolean result for every declared test', () => {
  const expected = ['a','b']
  expect(validResults([row, {...row,id:'b',passed:false}],expected)).toBe(true)
  for(const bad of [[],[row],[row,row],[row,{id:'b',passed:1}],[row,{...row,id:'c'}],null]) {
    expect(validResults(bad,expected)).toBe(false)
  }
})
