# Band sum

`values` is a list of integers. Return how many contiguous slices sum to `target`.

A slice is a nonempty stretch of neighbors. Negatives are allowed, so a later value can return the running sum to an earlier one. The empty list has no slice, and the answer is `0`. Do not return the slices themselves.

## Contract

```python
def band_sum(values: list[int], target: int) -> int:
```

```javascript
export function bandSum(values, target) {}
```

## Examples

```python
band_sum([1, 1, 1], 2) == 2
band_sum([1, 2, 3], 3) == 2
band_sum([], 0) == 0
```

`[1, 2, 3]` sums to `3` on `[1, 2]` and again on `[3]`. Those are two slices. `[1, 1, 1]` sums to `2` on the first pair and on the last pair, not on the whole list.

## Constraints

- Values and `target` may be negative or zero.
- Up to `100_000` integers.
- Leave `values` unchanged.

## In the interview

Which inputs of length n give the maximum number of matching slices for a target of zero?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 180
```
