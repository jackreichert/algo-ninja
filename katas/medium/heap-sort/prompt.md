# Heap sort

Turn the list into a max-heap. Then move the root, which is the largest value, to the end, and repair the heap on the prefix that remains.

## Contract

```python
def heap_sort(values: list[int]) -> list[int]:
```

```javascript
export function heapSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
heap_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
heap_sort([3, 1, 2]) == [1, 2, 3]
```

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time and O(1) extra memory on the working copy.

## In the interview

Building a heap by repeated insertion can take O(n log n) time. Why can building it from the bottom take linear time? Count how many nodes can move down two or more levels.

```bash
uv run dojo test 61
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
