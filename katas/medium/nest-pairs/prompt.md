# Nest pairs

Return every balanced string made from exactly `pairs` copies of `(` and `pairs` copies of `)`.

## What balanced means

The only characters are `(` and `)`.

Read the string from left to right. Keep a count of opening parentheses that are not yet matched.

- Start the count at 0.
- `(` adds 1.
- `)` subtracts 1.
- The count must never fall below 0.
- The count must finish at 0.

A `)` matches the most recent unmatched `(`. The string `())(` has two of each character, and it is not balanced. Its count goes negative on the first character.

## Contract

```python
def nest_pairs(pairs: int) -> list[str]:
```

```javascript
export function nestPairs(pairs) {}
```

Return each balanced string once. Sort them in dictionary order. At the first character where two strings differ, `(` comes before `)`.

Zero pairs returns one string, `""`. Raise `ValueError` when `pairs` is negative.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
nest_pairs(0) == [""]
nest_pairs(1) == ["()"]
nest_pairs(2) == ["(())", "()()"]
nest_pairs(3) == ["((()))", "(()())", "(())()", "()(())", "()()()"]
```

For two pairs, `(())` comes before `()()` because the second character is `(` in one string and `)` in the other.

`((()))` comes before `(()())` for the same reason, at the third character. `(())()` comes before `()(())` because they differ at the second character.

## Constraints

- `0 <= pairs <= 8`
- Build only balanced strings. Do not write every string of the right length and throw away the broken ones.

## In the interview

How would you count the valid strings without returning them? What would change about the space requirement?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 73
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
