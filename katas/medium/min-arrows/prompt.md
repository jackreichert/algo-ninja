# Min arrows

Balloons are closed intervals `[start, end]`. An arrow at `x` bursts every balloon with `start <= x <= end`. Return the fewest arrows that burst them all.

Sharing an endpoint lets one arrow burst both balloons. `[1, 2]` and `[2, 3]` need one arrow, at `2`. An empty list needs `0`. This is not the number of balloons.

## Contract

```python
def min_arrows(balloons: list[list[int]]) -> int:
```

```javascript
export function minArrows(balloons) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
min_arrows([[10, 16], [2, 8], [1, 6], [7, 12]]) == 2
min_arrows([[1, 2], [3, 4]]) == 2
min_arrows([]) == 0
```

`[1, 6]` and `[2, 8]` share the point `6`, so one arrow there bursts both. `[7, 12]` and `[10, 16]` share a later point, so a second arrow finishes the set. `[1, 2]` and `[3, 4]` share nothing.

## Constraints

- Intervals are closed. `start <= end`.
- Up to `100_000` balloons.
- Leave `balloons` unchanged.

## In the interview

If you sort by end and shoot at that end, which next balloon is the first that needs a new arrow?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 197
```
