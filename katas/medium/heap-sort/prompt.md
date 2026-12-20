# Heap sort

Use heap sort with a max-heap to sort a list of integers.

## Contract

```python
def heap_sort(values: list[int]) -> list[int]:
```

```javascript
export function heapSort(values) {}
```

Return a new list in ascending order, keeping every occurrence of each value. Leave `values` unchanged, even when it is already in order or empty.

Implement the sort in your sheet. The tests check the entire source, including comments.

- In `solution.py`, avoid `sorted(`, `.sort(` and `heapq`.
- In `solution.js`, avoid `.sort(` and `.toSorted(`.

## Examples

```python
heap_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
heap_sort([3, 1, 2]) == [1, 2, 3]
```

For `[2, -1, 2]`, the result is `[-1, 2, 2]`. Both copies of `2` remain.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time and O(1) extra memory on the working copy.

## In the interview

How much time does your implementation spend building the heap? Justify the bound separately from the rest of the sort.

```bash
uv run dojo test 61
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
