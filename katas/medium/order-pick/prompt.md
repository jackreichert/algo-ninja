# Order pick

Return the `k`th smallest value in `values`, counting from 1. Values may repeat.

Count each occurrence separately. Leave the caller's list unchanged. `k` is in range.

## Contract

```python
def order_pick(values: list[int], k: int) -> int:
```

```javascript
export function orderPick(values, k) {}
```

## Examples

```python
order_pick([3, 2, 1, 5, 6, 4], 2) == 2
order_pick([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) == 3
order_pick([1], 1) == 1
```

The second smallest of `[3, 2, 1, 5, 6, 4]` is 2, not the second largest 5. Duplicates count separately. Sorted, `[3, 2, 3, 1, 2, 4, 5, 5, 6]` is `1, 2, 2, 3`, so the fourth value is 3.

## Constraints

- `k` counts from 1 and is between 1 and the length.
- Repeated values are real entries. In [1, 2, 2, 3], the fourth smallest value is 3.
- Aim for average linear time. A full sort is the slow version.

## In the interview

How would you handle many different ranks requested from the same unchanged list?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 113
```
