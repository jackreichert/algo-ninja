# Lower bound

`values` is sorted ascending. Return the first index whose value is greater than or equal to `target`.

This is not plain search. Plain search, kata 29, returns an exact hit or `-1`. Here a missing target still has an answer: the first later value, or `len(values)` when every value is smaller. Duplicates stay. Do not scan from the left.

## Contract

```python
def lower_bound(values: list[int], target: int) -> int:
```

```javascript
export function lowerBound(values, target) {}
```

## Examples

```python
lower_bound([1, 2, 2, 3], 2) == 1
lower_bound([1, 2, 2, 3], 4) == 4
lower_bound([1, 2, 2, 3], 0) == 0
lower_bound([], 1) == 0
```

Target 2 occurs at index 1 and index 2. The lower bound is the first of those, index 1. Target 4 is past every value, so the answer is 4, the length, not `-1`.

## Constraints

- Leave the input data unchanged.
- `values` is sorted ascending and may hold duplicates.
- An empty list returns 0.
- Aim for a logarithmic number of comparisons, not a walk from the left.

## In the interview

How would the answer change if the caller wanted the first value strictly greater than the target?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 92
```
