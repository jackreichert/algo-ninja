# Four sum

`values` may be in any order. Return every unique quadruplet of values that adds up to `target`.

This is not three sum. Three sum, kata 23, stops at three values. Here each answer uses four values, sorted ascending inside the quadruplet. Sort the list of quadruplets lexicographically. A value may be used only as often as it appears. Return `[]` when none qualify. Leave `values` unchanged.

## Contract

```python
def four_sum(values: list[int], target: int) -> list[list[int]]:
```

```javascript
export function fourSum(values, target) {}
```

## Examples

```python
four_sum([1, 0, -1, 0, -2, 2], 0) == [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]
four_sum([2, 2, 2, 2, 2], 8) == [[2, 2, 2, 2]]
four_sum([], 0) == []
```

Five 2s can form 8 in more than one choice of indexes. The values are the same quadruplet, so the list contains `[2, 2, 2, 2]` once.

## Constraints

- Up to a few hundred numbers. Values may be negative or repeated.
- Return values, not indexes. Do not emit the same quadruplet twice.
- Aim for O(n³) time.

## In the interview

How would the output size change if the caller wanted every matching group of four indices?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 91
```
