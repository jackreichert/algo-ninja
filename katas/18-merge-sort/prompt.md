# Merge sort

Split the list in half until each piece has one value. Merge those pieces back together in order.

## Contract

```python
def merge_sort(values: list[int]) -> list[int]:
```

```javascript
export function mergeSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
merge_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
merge_sort([2, 2, 1]) == [1, 2, 2]
```

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time on every input.

## In the interview

The data occupies ten times the available memory. How could you adapt the merge step to sorted files? Explain what limits the number of files you can merge in one pass.

```bash
uv run dojo test 18
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
