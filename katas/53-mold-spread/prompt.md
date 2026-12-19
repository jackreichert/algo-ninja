# Mold spread

A grid holds empty cells `0`, fresh cells `1`, and ripe cells `2`. Each minute, every ripe cell ripens the fresh cells that share a side with it. Empty cells never ripen and block the spread. Return how many minutes pass until no fresh cell remains. Return `-1` when some fresh cell can never ripen. Return `0` when no fresh cell is present.

## Contract

```python
def mold_spread(grid: list[list[int]]) -> int:
```

```javascript
export function moldSpread(grid) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Rows share one length. Cells are only `0`, `1`, and `2`. Raise `ValueError` otherwise. Do not change `grid`. An empty grid returns `0`.

## Examples

```python
mold_spread([[2, 1], [1, 1]]) == 2
mold_spread([[2, 1, 0], [1, 0, 1]]) == -1
mold_spread([[0, 2]]) == 0
```

In the first grid the ripe cell reaches its two neighbors in minute 1, and the far fresh cell in minute 2. In the second grid the last `1` does not share a side with any cell that can become ripe.

## Constraints

- Up to a few hundred rows and columns.
- Aim for one visit per cell.

## In the interview

Several ripe cells start at minute 0. Why does a walk that starts from only one of them report a minute count that is too high?

```bash
uv run dojo test 53
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
