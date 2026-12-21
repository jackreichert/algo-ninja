# Max chunks

`values` is a permutation of `0 .. n-1`. Split it into as many chunks as possible so that sorting each chunk sorts the whole list. Return how many chunks.

A chunk may be one value when that value is already in its final seat. The whole list is one chunk when an early value belongs at the end. This is not the number of values that are already sorted.

## Contract

```python
def max_chunks(values: list[int]) -> int:
```

```javascript
export function maxChunks(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
max_chunks([1, 0, 2, 3, 4]) == 4
max_chunks([4, 3, 2, 1, 0]) == 1
```

`[1, 0, 2, 3, 4]` must keep `1` and `0` in one chunk, because each belongs in the other's seat. After that, `2`, `3`, and `4` are each their own chunk, so the count is `4`. `[4, 3, 2, 1, 0]` cannot cut anywhere before the end.

## Constraints

- `values` is a permutation of `0 .. n-1`.
- Up to `100_000` values.
- Leave `values` unchanged. An empty permutation returns `0`.

## In the interview

A cut after index `i` is safe when the largest value so far is `i`. Why does that mean the values so far are exactly `0 .. i`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 193
```
