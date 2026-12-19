# Selection sort

Build the ordered list from the left. Each step selects the smallest value still sitting in the unsorted suffix and swaps it into place.

## Contract

```python
def selection_sort(values: list[int]) -> list[int]:
```

```javascript
export function selectionSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`. The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
selection_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
selection_sort([3, 3, 1]) == [1, 3, 3]
```

## Constraints

- `0 <= len(values) <= 1_000`
- The algorithm always scans the whole suffix. There is no early exit that changes the bound.

## In the interview

Writes are much more expensive than comparisons. How many swaps can your implementation make? Label the two 2s in `[2, 2, 1]` and trace whether they keep their order.

```bash
uv run dojo test 16
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
