# Bubble sort

Walk neighboring values and swap them when they are out of order. Repeat until a pass makes no swap.

## Contract

```python
def bubble_sort(values: list[int]) -> list[int]:
```

```javascript
export function bubbleSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`. The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
bubble_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
bubble_sort([]) == []
```

## Constraints

- `0 <= len(values) <= 1_000`
- Aim for O(n^2) comparisons. A pass with no swap can stop early.

## In the interview

Compare `[2, 3, 4, 5, 1]` and `[5, 1, 2, 3, 4]` using left-to-right passes. Both need four adjacent swaps. Why can they require different numbers of passes?

```bash
uv run dojo test 15
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
