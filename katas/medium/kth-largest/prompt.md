# Kth largest

Return the value at rank `k` when the integers are ranked from largest to smallest.

## Contract

```python
def kth_largest(values: list[int], k: int) -> int:
```

```javascript
export function kthLargest(values, k) {}
```

Ranks start at 1. Each occurrence takes a separate rank, even when values tie.

Raise `ValueError` unless `1 <= k <= len(values)`. An empty list has no valid rank.

Leave `values` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
kth_largest([3, 2, 1, 5, 6, 4], 2) == 5
kth_largest([3, 2, 1, 5, 6, 4], 1) == 6
kth_largest([3, 2, 1, 5, 6, 4], 6) == 1
kth_largest([3, 3], 2) == 3
```

In the first example, only `6` ranks ahead of `5`. In the last example, `3` occupies both ranks.

## Constraints

- `1 <= len(values) <= 100_000` when `k` is valid.
- Aim for O(n log k) time and O(k) extra memory.

## In the interview

The numbers arrive in a stream too large to store. How does the memory requirement change if you learn `k` only after the stream ends?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 62
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
