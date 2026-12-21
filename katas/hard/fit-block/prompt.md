# Fit block

Each envelope is `[width, height]`. One envelope fits inside another only when its width is strictly smaller and its height is strictly smaller. Rotation is not allowed. Return the length of the longest chain of envelopes you can nest.

Equal width or equal height does not nest, even when the other side is smaller. `[1, 1]` does not fit in `[1, 1]`. The chain length of one envelope is 1. An empty list is 0. Leave `envelopes` unchanged.

## Contract

```python
def fit_block(envelopes: list[list[int]]) -> int:
```

```javascript
export function fitBlock(envelopes) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
fit_block([[5, 4], [6, 4], [6, 7], [2, 3]]) == 3
fit_block([[1, 1], [1, 1]]) == 1
fit_block([[4, 5], [4, 6], [6, 7]]) == 2
```

`[2, 3]` fits in `[5, 4]`, and `[5, 4]` fits in `[6, 7]`. That chain has length 3. `[6, 4]` shares a height with `[5, 4]`, so it does not extend that chain. The two copies of `[1, 1]` do not nest. Two envelopes of width 4 do not nest either, so the longest chain there is `[4, 5]` then `[6, 7]`, length 2.

## Constraints

- Widths and heights are positive integers.
- Both sides must be strictly smaller. Rotation is forbidden.
- The expected bound is `n log n` after sorting, not a square comparison of every pair.

## In the interview

After you sort by width, equal widths must not form an increasing chain of heights. Why does sorting those equal widths by height descending make a strict height run do the rest?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 168
```
