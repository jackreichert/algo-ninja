# Bubble sort

Implement bubble sort to return a new list of integers in nondecreasing order.

## Contract

```python
def bubble_sort(values: list[int]) -> list[int]:
```

```javascript
export function bubbleSort(values) {}
```

Leave `values` unchanged. Keep all occurrences of repeated values. For an empty input, return a new empty list.

Implement the algorithm in your solution file. The tests reject `sorted(`, `.sort(` and `heapq` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

## Examples

```python
bubble_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
bubble_sort([]) == []
```

## Constraints

- `0 <= len(values) <= 1_000`
- Aim for O(n²) comparisons in the worst case and a single pass on sorted input.

## In the interview

Compare `[2, 3, 4, 5, 1]` and `[5, 1, 2, 3, 4]`. How many comparisons and swaps does your implementation make for each?

```bash
uv run dojo test 15
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
