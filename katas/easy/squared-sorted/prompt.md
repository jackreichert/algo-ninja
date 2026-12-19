# Squared sorted

A list of integers is sorted ascending. It may contain negatives. Return a new list of the squares, also sorted ascending.

## Contract

```python
def squared_sorted(values: list[int]) -> list[int]:
```

```javascript
export function squaredSorted(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Do not change `values`. An empty list returns an empty list.

## Examples

```python
squared_sorted([-4, -1, 0, 3, 10]) == [0, 1, 9, 16, 100]
squared_sorted([-7, -3, 2, 3, 11]) == [4, 9, 9, 49, 121]
squared_sorted([]) == []
```

## Constraints

- `0 <= len(values) <= 100_000`
- `values` is sorted ascending.
- Aim for O(n) time. Sorting the squares is correct and costs O(n log n). Say that, then do the linear pass.

## In the interview

Why can an interior value never have a larger square than both endpoints? Use that argument to explain how many comparisons you need when every value is negative.

```bash
uv run dojo test 03
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
