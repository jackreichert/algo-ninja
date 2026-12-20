# Subsequence

Can you obtain `sequence` by deleting zero or more elements from `values` without changing the order of the remaining elements?

## Contract

```python
def contains_subsequence(values: list[int], sequence: list[int]) -> bool:
```

```javascript
export function containsSubsequence(values, sequence) {}
```

Return `True` if you can, otherwise `False`. Each occurrence in `sequence` needs a distinct position in `values`. An empty sequence matches any list, including an empty one.

## Examples

```python
contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]) is True
contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, 10, -1]) is False
contains_subsequence([1, 2, 3], []) is True
contains_subsequence([], [1]) is False
```

The first two queries differ only in the order of `-1` and `10`. The list contains no `-1` after `10`.

## Constraints

- `0 <= len(values), len(sequence) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

How would you handle a million short queries against the same long list? Discuss the trade-off between preparation time, query time and memory.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 02
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
