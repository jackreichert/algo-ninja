# Ring greater

A circular dial lists one integer in each slot. For each slot, report the next strictly greater value, walking forward and wrapping once.

The result has one entry per slot, in the same order as `values`. It is the greater value, not the index and not the distance. Warmer span, kata 33, counts steps and does not wrap. This kata wraps and returns the value.

Walk forward from the next slot. After the last slot, continue at the first slot. Stop when the scan returns to the slot it started from. The first strictly greater value on that path is the answer. Equal is not greater. If the scan returns home with no greater value, the answer is `None`. The largest value on the dial is always `None`, even when smaller values sit ahead of it. A slot can see a greater value by wrapping past the end. That is still one forward scan, not a second lap.

Return `[]` for an empty dial. Leave `values` unchanged.

## Contract

```python
def ring_greater(values: list[int]) -> list[int | None]:
```

```javascript
export function ringGreater(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
ring_greater([1, 2, 1]) == [2, None, 2]
ring_greater([5, 4, 3]) == [None, 5, 5]
ring_greater([1]) == [None]
ring_greater([]) == []
ring_greater([2, 2]) == [None, None]
ring_greater([1, 2, 3, 4, 3]) == [2, 3, 4, None, 4]
```

In `[1, 2, 1]`, the first `1` meets `2` immediately. The `2` is the largest value, so it wraps all the way home and stays `None`. The last `1` wraps past the end and meets the `2`.

In `[5, 4, 3]`, `5` has no greater value. `4` skips `3`, wraps, and meets `5`. `3` wraps and meets `5` before it meets `4`. The result is `[None, 5, 5]`, not three empty answers.

In `[1, 2, 3, 4, 3]`, the last `3` wraps past `1` and `2` and meets `4`.

## Constraints

- `0 <= len(values) <= 100_000`
- Values are integers and may be negative or equal.
- Aim for one pass around the dial, plus the wrap, in O(n) time.

## In the interview

Which slots stay `None` on a strictly decreasing dial, and which slots find a greater value only by wrapping?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 95
```
