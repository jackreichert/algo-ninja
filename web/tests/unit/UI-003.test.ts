import {expect, test} from 'vitest'
import {failureParts, publishedCases} from '../../src/ui/results/readout'

test('labels a two-token failure and leaves spaced values in the diagnostic', () => {
  expect(failureParts('Error: Assertion failed for false true')).toEqual({
    actual: 'false',
    expected: 'true',
    diagnostic: 'Error: Assertion failed for false true',
  })
  const spaced = 'Error: Assertion failed for hello there true'
  expect(failureParts(spaced)).toEqual({diagnostic: spaced})
  expect(failureParts('Error: Write the nodes.')).toEqual({diagnostic: 'Error: Write the nodes.'})
  expect(failureParts('Assertion failed: assert False is True')).toMatchObject({
    actual: 'False',
    expected: 'True',
  })
})

test('published cases are the prompt examples, not the hidden suite', () => {
  const prompt = [
    'Intro',
    '',
    '## Examples',
    '',
    '```python',
    'phrase_palindrome("A") is True',
    'phrase_palindrome("ab") is False',
    '```',
    '',
    'A note that is not another case.',
    '',
    '## Constraints',
    '',
    '- keep',
    '',
  ].join('\n')
  expect(publishedCases(prompt, 'js')).toEqual([
    {input: 'phrase_palindrome("A")', expected: 'True'},
    {input: 'phrase_palindrome("ab")', expected: 'False'},
  ])
  expect(publishedCases('No examples here.\n\n## Constraints\n\n- one', 'py')).toEqual([])
  expect(publishedCases('## Examples\n\nPush 1, then 2.\n\n## Constraints\n', 'js')).toEqual([
    {prose: true},
  ])
})
