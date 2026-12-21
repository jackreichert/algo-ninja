# Bit counts

Given `n >= 0`, return a list `ans` of length `n + 1` where `ans[i]` is the number of `1` bits in `i`.

Index `0` has no `1` bits, so `ans[0]` is `0`. This is not the value `i` itself, and it is not the count of bits in `n` alone.

## Contract

```python
def bit_counts(n: int) -> list[int]:
```

```javascript
export function bitCounts(n) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
bit_counts(2) == [0, 1, 1]
bit_counts(5) == [0, 1, 1, 2, 1, 2]
```

`5` is `101` in binary, which has two `1` bits, so the last entry is `2`. `4` is `100`, which has one. The list is indexed by the number, from `0` through `n`.

## Constraints

- `n` is at least `0` and at most `100_000`.
- `ans[i]` counts `1` bits in `i`, not in `n`.

## In the interview

`i >> 1` is `i` with the last bit dropped. What does `i & 1` add to the count you already stored for `i >> 1`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 188
```
