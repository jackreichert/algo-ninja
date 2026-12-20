# Insertion sort

Implement insertion sort to return a new list of integers in nondecreasing order.

## Contract

```python
def insertion_sort(values: list[int]) -> list[int]:
```

```javascript
export function insertionSort(values) {}
```

Leave `values` unchanged. Keep all occurrences of repeated values. For an empty input, return a new empty list.

Implement the algorithm in your solution file. The tests reject `sorted(`, `.sort(` and `heapq` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

## Examples

```python
insertion_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
insertion_sort([2, 2, 1]) == [1, 2, 2]
```

## Constraints

- `0 <= len(values) <= 1_000`
- Aim for close to linear time on nearly sorted input.

## In the interview

Compare an already sorted list with a list in reverse order. How do the numbers of comparisons and writes change?

```bash
uv run dojo test 17
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
