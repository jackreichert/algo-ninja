# Consecutive run

`values` is an unsorted list of integers. Return the length of the longest run of consecutive values.

Duplicates do not make a run longer. The values `1, 1, 1` are a run of length 1. Order in the list does not matter. An empty list has length 0. Aim for linear time.

## Contract

```python
def consecutive_run(values: list[int]) -> int:
```

```javascript
export function consecutiveRun(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
consecutive_run([100, 4, 200, 1, 3, 2]) == 4
consecutive_run([0]) == 1
consecutive_run([]) == 0
```

`[100, 4, 200, 1, 3, 2]` holds the run `1, 2, 3, 4`. That is length 4. `100` and `200` are runs of length 1. Sorting would also find 4, and it is more than linear.

## Constraints

- Values may be negative or repeated.
- Up to `100_000` integers. Aim for linear time.
- Leave `values` unchanged.

## In the interview

A value starts a run only when `value - 1` is absent. Why does that visit each run once?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 179
```
