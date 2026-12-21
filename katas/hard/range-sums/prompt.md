# Range sums

`values` is the starting array. Each op is `['sum', left, right]` or `['set', index, value]`. Return the list of sum results, in order.

`sum` is inclusive: it adds every value from `left` through `right`. `set` replaces the value at `index`. It does not add to it. Indexes are in range. Later sums see earlier sets. Leave `values` unchanged.

## Contract

```python
def range_sums(values: list[int], ops: list) -> list[int]:
```

```javascript
export function rangeSums(values, ops) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
range_sums([1, 3, 5], [['sum', 0, 2], ['set', 1, 2], ['sum', 0, 2]]) == [9, 8]
```

The first sum is `1 + 3 + 5`, which is `9`. The set writes `2` over the old `3`, not on top of it. The second sum is `1 + 2 + 5`, which is `8`.

## Constraints

- Indexes are inside the array. `left <= right` on a sum.
- Up to `100_000` values and operations together.
- Leave `values` unchanged.
- A sum is exact. It may pass 2^53. In JavaScript, return a number while it fits in a safe integer, and a bigint after that.

## In the interview

A binary indexed tree stores prefixes. `set` is not an add. What delta do you send into the tree?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 189
```
