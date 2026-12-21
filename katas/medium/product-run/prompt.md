# Product run

`values` is a nonempty list of integers. Return the largest product of any nonempty contiguous slice.

Negatives and zeros are allowed. Two negatives in the same slice can make a positive product. A zero splits the slice, and the zero itself is a candidate product. This is not the largest sum.

## Contract

```python
def product_run(values: list[int]) -> int:
```

```javascript
export function productRun(values) {}
```

## Examples

```python
product_run([2, 3, -2, 4]) == 6
product_run([-2, 0, -1]) == 0
product_run([-2]) == -2
```

`[2, 3, -2, 4]` multiplies to `6` on the prefix `[2, 3]`. The longer slices go negative or smaller. `[-2, 0, -1]` cannot beat `0`, because each negative stands alone and the products that include `0` are `0`. A single negative has no better slice than itself.

## Constraints

- `values` is nonempty and may hold negatives and zeros.
- Up to `100_000` integers. Products fit in a signed 32-bit integer in the tests.
- Leave `values` unchanged.

## In the interview

Give an example where the best product comes from a single value despite the presence of other nonzero values.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 181
```
