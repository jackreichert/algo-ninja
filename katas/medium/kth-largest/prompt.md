# Kth largest

Return the value at rank `k` when the integers are ranked from largest to smallest.

## What the rank is

Write the values in descending numeric order and count from the left, starting at 1. Rank 1 is the largest value. Rank 2 is the next one. Each copy takes its own rank, even when the values are equal.

The rank is not a position in the input. It is not an index. It is not "the kth distinct value." Equal values do not collapse into one rank.

Leave `values` unchanged. Return the value at that rank, not its position.

## Contract

```python
def kth_largest(values: list[int], k: int) -> int:
```

```javascript
export function kthLargest(values, k) {}
```

Raise `ValueError` unless `1 <= k <= len(values)`. An empty list has no valid rank. `k` of 0 raises. `k` past the last rank raises.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
kth_largest([3, 2, 1, 5, 6, 4], 2) == 5
kth_largest([3, 2, 1, 5, 6, 4], 1) == 6
kth_largest([3, 2, 1, 5, 6, 4], 6) == 1
kth_largest([3, 3], 2) == 3
```

Descending order of the first list is `6, 5, 4, 3, 2, 1`. Rank 2 is `5`. Only `6` ranks ahead of it. Rank 1 is `6`. Rank 6 is `1`. After those calls the list is still `[3, 2, 1, 5, 6, 4]`.

`[3, 3]` in descending order is `3, 3`. Both ranks are `3`. The second copy is rank 2. You do not reject the second `3` as a duplicate.

```python
kth_largest([4], 1) == 4
kth_largest([5, 1, 5], 3) == 1
kth_largest([-2, 0, -2, 1], 4) == -2
```

`[5, 1, 5]` in descending order is `5, 5, 1`. Rank 3 is `1`.

`[-2, 0, -2, 1]` in descending order is `1, 0, -2, -2`. Rank 4 is `-2`, the second copy of the smallest value. There are only three distinct values. Rank 4 still exists, because each copy counts. The order is numeric from largest to smallest. It is not the order `-2` first appeared in the input.

`kth_largest([1], 0)`, `kth_largest([1], 2)`, and `kth_largest([], 1)` raise.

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
