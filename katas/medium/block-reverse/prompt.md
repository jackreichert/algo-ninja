# Block reverse

Reverse each block of `k` values in `values`. A tail shorter than `k` stays in its original order. Return a new list.

Reverse relay, kata 36, reverses the whole list. Here a block stops after `k` values. `k >= 1`. Raise `ValueError` when `k < 1`. Leave the input list unchanged.

## Contract

```python
def block_reverse(values: list[int], k: int) -> list[int]:
```

```javascript
export function blockReverse(values, k) {}
```

Write `solution.py` and `solution.js`. In JavaScript, throw `Error` when Python raises `ValueError`.

## Examples

```python
block_reverse([1, 2, 3, 4, 5], 2) == [2, 1, 4, 3, 5]
block_reverse([1, 2, 3, 4, 5], 3) == [3, 2, 1, 4, 5]
block_reverse([1, 2, 3], 5) == [1, 2, 3]
```

With `k` 3, the first block `1, 2, 3` flips and the tail `4, 5` is shorter than 3, so it stays. With `k` 5 on three values, the only block is short, so nothing flips.

## Constraints

- `k >= 1`. A smaller `k` raises `ValueError`.
- Return a new list. Do not reverse a short tail.
- The input order stays as the caller left it.

## In the interview

Reverse relay flips one whole chain. Where do you stop that flip when only `k` values belong to the current block?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 97
```
