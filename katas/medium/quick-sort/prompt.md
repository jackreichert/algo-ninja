# Quick sort

Implement quick sort for a list of integers.

## Contract

```python
def quick_sort(values: list[int]) -> list[int]:
```

```javascript
export function quickSort(values) {}
```

Return a new list in ascending order, keeping every occurrence of each value. Leave `values` unchanged, even when it is already in order or empty.

Implement the sort in your sheet. The tests check the entire source, including comments.

- In `solution.py`, avoid `sorted(`, `.sort(` and `heapq`.
- In `solution.js`, avoid `.sort(` and `.toSorted(`.

## Examples

```python
quick_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
quick_sort([3, 3, 1]) == [1, 3, 3]
```

## Constraints

- `0 <= len(values) <= 100_000` on typical inputs.
- Use the last value of each range as its pivot. Values equal to the pivot belong on the greater-or-equal side.

## In the interview

How does your implementation behave on sorted input and on a list of identical values? What is the maximum call-stack depth in each case?

```bash
uv run dojo test 67
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
