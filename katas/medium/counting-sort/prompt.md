# Counting sort

Count how many times each integer appears, then write the values back from the smallest integer to the largest.

## Contract

```python
def counting_sort(values: list[int]) -> list[int]:
```

```javascript
export function countingSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
counting_sort([4, 1, 3, 1, 2]) == [1, 1, 2, 3, 4]
counting_sort([-1, 2, -1]) == [-1, -1, 2]
```

## Constraints

- `0 <= len(values) <= 100_000`
- Let `span` be `max(values) - min(values) + 1`. Aim for O(n + span). This is the right sort when the span is small.

## In the interview

Compare sorting 100,000 integers in the range 0 to 100 with sorting three integers spread across a billion possible values. Which quantity drives memory use? When would you switch algorithms?

```bash
uv run dojo test 68
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
