# Palindrome cuts

Return the minimum number of cuts that split `text` into palindromic pieces. A piece is a contiguous slice. Every piece in the split must be a palindrome.
A string that is already a palindrome needs 0 cuts. A single letter needs 0. The empty string needs 0. Cuts are the gaps you insert, not the number of pieces.

## Contract

```python
def palindrome_cuts(text: str) -> int:
```

```javascript
export function palindromeCuts(text) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
palindrome_cuts("aab") == 1
palindrome_cuts("a") == 0
palindrome_cuts("abab") == 1
```

`aab` is not a palindrome. One cut makes `aa` and `b`, and both are palindromes. Two cuts, into three letters, also works and costs more. `abab` becomes `aba` and `b`, or `a` and `bab`, which is one cut.

## Constraints

- The string is at most a few hundred characters.
- A palindrome needs 0 cuts. Count cuts, not pieces.
- The empty string returns 0.

## In the interview

A palindrome needs no cut. What does a cut at the start of a palindromic suffix cost when the prefix before it is already solved?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 143
```
