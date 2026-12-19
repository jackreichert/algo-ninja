# Insertion sort

Take each next value and insert it into the sorted prefix by shifting larger values one step to the right.

## Contract

```python
def insertion_sort(values: list[int]) -> list[int]:
```

```javascript
export function insertionSort(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript tests read `solution.js` and reject a call to `.sort` or `.toSorted`.

Return a new list in ascending order. Do not change `values`.

Write the algorithm in this file. The tests read `solution.py` and reject a call to `sorted`, `list.sort`, or `heapq`.

## Examples

```python
insertion_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
insertion_sort([2, 2, 1]) == [1, 2, 2]
```

## Constraints

- `0 <= len(values) <= 1_000`
- A nearly sorted list should cost close to linear time.

## In the interview

A teammate proposes binary search for the insertion point. Which cost falls and which cost stays quadratic on reversed input? Where should a new value go among equal keys?

```bash
uv run dojo test 17
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
