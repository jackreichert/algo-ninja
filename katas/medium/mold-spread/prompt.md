# Mold spread

A grid contains empty cells (`0`), fresh cells (`1`) and ripe cells (`2`). How many minutes does it take for all fresh cells to ripen?

## Contract

```python
def mold_spread(grid: list[list[int]]) -> int:
```

```javascript
export function moldSpread(grid) {}
```

At the start of each minute, every ripe cell affects its neighbors above, below, left and right. All adjacent fresh cells ripen simultaneously at the end of that minute. They can spread ripeness starting in the next minute. Empty cells stay empty and block the spread.

Return the elapsed minutes when the last fresh cell ripens. Return `-1` if any fresh cell can never ripen. Return `0` if there are no fresh cells initially, including for an empty grid.

Raise `ValueError` if row lengths differ or any cell contains a value other than `0`, `1` or `2`. Leave `grid` unchanged.

In JavaScript, throw `Error` for `ValueError`.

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

What result should a row of five cells give when both ends are ripe and the middle three are fresh? Explain what changes each minute.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 53
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
