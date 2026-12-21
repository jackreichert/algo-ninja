# Missing positive

`values` is a list of integers. Return the smallest missing positive integer.

Nonpositive numbers and duplicates do not fill a positive slot. `1` is missing when it never appears, even if larger positives do. An empty list is missing `1`. Aim for linear time. Do not sort the caller's list.

## Contract

```python
def missing_positive(values: list[int]) -> int:
```

```javascript
export function missingPositive(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
missing_positive([1, 2, 0]) == 3
missing_positive([3, 4, -1, 1]) == 2
missing_positive([7, 8, 9]) == 1
missing_positive([]) == 1
```

`[7, 8, 9]` holds three positives and none of them is `1`. The smallest missing positive is `1`, not `10`. `[3, 4, -1, 1]` already contains `1`, and `2` is the first hole.

## Constraints

- Values may be negative, zero, or larger than the length.
- Duplicates may appear.
- Up to `100_000` integers. Aim for linear time.
- Leave `values` unchanged.

## In the interview

Only the positives `1` through `len(values)` can change the answer. Why can a larger positive be ignored?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 176
```
