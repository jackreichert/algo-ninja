# Max chunks

`values` is a permutation of `0 .. n-1`. Split it into as many chunks as possible so that sorting each chunk sorts the whole list. Return how many chunks.

Chunks are nonempty contiguous pieces covering the input in order. The pieces must stay in that order after each is sorted.

## Contract

```python
def max_chunks(values: list[int]) -> int:
```

```javascript
export function maxChunks(values) {}
```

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

Give a permutation where a value already at its final index cannot form a chunk by itself.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 193
```
