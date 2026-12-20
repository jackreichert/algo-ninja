# Selection sort

Implement selection sort to return a new list of integers in nondecreasing order.

## Contract

```python
def selection_sort(values: list[int]) -> list[int]:
```

```javascript
export function selectionSort(values) {}
```

Leave `values` unchanged. Keep all occurrences of repeated values. For an empty input, return a new empty list.

Implement the algorithm in your solution file. The tests reject `sorted(`, `.sort(` and `heapq` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

## Examples

```python
selection_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
selection_sort([3, 3, 1]) == [1, 3, 3]
```

## Constraints

- `0 <= len(values) <= 1_000`
- Expect O(n²) comparisons even on sorted input.

## In the interview

Suppose writes are expensive. How many swaps can your implementation make? Would two equal values always keep their original order?

```bash
uv run dojo test 16
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
