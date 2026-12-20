# Counting sort

Use counting sort to put integers in ascending order. Values may be negative or repeated.

## Contract

```python
def counting_sort(values: list[int]) -> list[int]:
```

```javascript
export function countingSort(values) {}
```

Return a new list in ascending order, keeping every occurrence of each value. Leave `values` unchanged, even when it is already in order or empty.

Implement the sort in your sheet. The tests check the entire source, including comments.

- In `solution.py`, avoid `sorted(`, `.sort(` and `heapq`.
- In `solution.js`, avoid `.sort(` and `.toSorted(`.

## Examples

```python
counting_sort([4, 1, 3, 1, 2]) == [1, 1, 2, 3, 4]
counting_sort([-1, 2, -1]) == [-1, -1, 2]
```

## Constraints

- `0 <= len(values) <= 100_000`
- For nonempty input, `span = max(values) - min(values) + 1`. Aim for O(n + span) time.

## In the interview

Compare 100,000 values between 0 and 100 with three values a billion apart. How much memory would you need in each case?

```bash
uv run dojo test 68
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
