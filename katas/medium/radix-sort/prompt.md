# Radix sort

Sort non-negative integers one digit at a time, from the ones place toward the highest place. Each pass is a stable counting sort on that digit.

## Contract

```python
def radix_sort(values: list[int]) -> list[int]:
```

```javascript
export function radixSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
radix_sort([32, 5, 41, 8]) == [5, 8, 32, 41]
radix_sort([0, 10, 2]) == [0, 2, 10]
```

## Constraints

- `0 <= len(values) <= 100_000`
- Every value is `>= 0`. A negative raises `ValueError`.
- Aim for O(d (n + 10)), where d is the number of digits in the largest value.

## In the interview

Trace `[12, 11, 21]` through the ones and tens passes. Show how an unstable tens pass can undo earlier work. What changes if you process two digits per pass?

```bash
uv run dojo test 69
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
