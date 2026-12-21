# Split load

Split `weights` into `parts` contiguous pieces. Return the smallest limit such that every piece sums to at most that limit.

Ferry load, kata 31, is the same search on a different story. The answer is the minimized largest piece sum, not the pieces themselves. `1 <= parts <= len(weights)`. Weights are positive.

## Contract

```python
def split_load(weights: list[int], parts: int) -> int:
```

```javascript
export function splitLoad(weights, parts) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
split_load([7, 2, 5, 10, 8], 2) == 18
split_load([1, 2, 3, 4], 4) == 4
split_load([1, 2, 3, 4], 1) == 10
```

Two pieces of `[1, 2, 3, 4]` can be `1+2+3` and `4`. The largest piece is 6. The even split `1+2` and `3+4` costs 7, which is worse. One piece must carry the whole sum, 10. Four pieces must carry the heaviest single weight, 4.

## Constraints

- Weights are positive. `parts` is between 1 and the length, inclusive.
- Pieces are contiguous and cover the list in order.
- Aim for a search on the limit, not a search over every cut.

## In the interview

Ferry load asks whether one limit works. How do you turn that yes-or-no check into the smallest limit?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 94
```
