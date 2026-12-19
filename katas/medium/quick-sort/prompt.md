# Quick sort

Pick a pivot, partition the other values into those smaller than the pivot and those greater than or equal to it, then sort the two sides.

## Contract

```python
def quick_sort(values: list[int]) -> list[int]:
```

```javascript
export function quickSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
quick_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
quick_sort([3, 3, 1]) == [1, 3, 3]
```

## Constraints

- `0 <= len(values) <= 100_000` on typical inputs.
- This version pivots on the last value. A sorted input is the worst case.

## In the interview

Compare already sorted input with an array of equal values. Which case can a random pivot fix? Explain how to limit call-stack depth even when the partitions remain uneven.

```bash
uv run dojo test 67
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
