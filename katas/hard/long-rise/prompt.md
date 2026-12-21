# Long rise

Return the length of the longest strictly increasing subsequence of `values`. The values do not have to sit next to each other. Rising run, kata 77, is this same length. The bound here is `n log n`. The slow row is the square scan.
Equal values do not extend the subsequence. An empty list has length 0. One value, or a run of copies, has length 1. Return the length, not the values themselves.

## Contract

```python
def long_rise(values: list[int]) -> int:
```

```javascript
export function longRise(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
long_rise([10, 9, 2, 5, 3, 7, 101, 18]) == 4
long_rise([]) == 0
long_rise([7, 7, 7]) == 1
```

`2, 3, 7, 101` and `2, 5, 7, 18` both have length 4. They are not contiguous slices. The three 7s stay at length 1 because the rise is strict.

## Constraints

- Up to `100_000` values. A square scan is too slow.
- The bound is `n log n` time and linear extra memory.
- Strictly increasing. Leave `values` unchanged.

## In the interview

Rising run can afford a square scan on a short list. Which array do you binary-search so the same length stays inside `n log n`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 122
```
