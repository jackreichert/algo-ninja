# Merge sort

Implement merge sort to return a new list of integers in nondecreasing order.

## Contract

```python
def merge_sort(values: list[int]) -> list[int]:
```

```javascript
export function mergeSort(values) {}
```

Leave `values` unchanged. Keep all occurrences of repeated values. For an empty input, return a new empty list.

Implement the algorithm in your solution file. The tests reject `sorted(`, `.sort(` and `heapq` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

## Examples

```python
merge_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
merge_sort([2, 2, 1]) == [1, 2, 2]
```

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time on every input.

## In the interview

How would you adapt your implementation if the data were ten times larger than the available memory? What would determine the cost of reading and writing the data?

```bash
uv run dojo test 18
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
