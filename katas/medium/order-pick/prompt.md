# Order pick

Return the `k`th smallest value in `values`, counting from 1. Values may repeat.

Kth largest, kata 62, keeps a heap. This should be selection: average linear in the length. Do not require the whole list to end up sorted. Leave the caller's list unchanged. `k` is in range.

## Contract

```python
def order_pick(values: list[int], k: int) -> int:
```

```javascript
export function orderPick(values, k) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
order_pick([3, 2, 1, 5, 6, 4], 2) == 2
order_pick([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) == 3
order_pick([1], 1) == 1
```

The second smallest of `[3, 2, 1, 5, 6, 4]` is 2, not the second largest 5. Duplicates count separately. Sorted, `[3, 2, 3, 1, 2, 4, 5, 5, 6]` is `1, 2, 2, 3`, so the fourth value is 3.

## Constraints

- `k` counts from 1 and is between 1 and the length.
- Repeated values are real entries. The fourth  of a list with two 2s can be 3.
- Aim for average linear time. A full sort is the slow version.

## In the interview

Kth largest can keep a heap of size `k`. What partition replaces that heap when average linear time is the goal?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 113
```
