# Subsequence

A sequence is hidden inside a longer list when its values appear in that same order, not necessarily side by side. Extra values in the list are fine.

## Contract

```python
def contains_subsequence(values: list[int], sequence: list[int]) -> bool:
```

```javascript
export function containsSubsequence(values, sequence) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return `True` when `sequence` is a subsequence of `values`.

An empty sequence is always present. An empty `values` list contains only the empty sequence.

## Examples

```python
contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]) is True
contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, 10, -1]) is False
contains_subsequence([1, 2, 3], []) is True
contains_subsequence([], [1]) is False
```

## Constraints

- `0 <= len(values), len(sequence) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

You receive a million short queries against the same long list. What could you index once? Explain how a query with repeated values would use that index without reusing a position.

```bash
uv run dojo test 02
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
