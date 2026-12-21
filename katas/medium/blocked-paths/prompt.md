# Blocked paths

`grid` is a rectangle of 0 and 1. A 1 is a blocked cell. Start at the top left and finish at the bottom right, moving only right or down. Return how many paths stay on 0 cells.

Path count, kata 154, is this walk on an open grid. Here a blocked cell contributes no paths, and it cannot be entered. If the start or the finish is blocked, return 0. A single open cell is one path: you are already there.

## Contract

```python
def blocked_paths(grid: list[list[int]]) -> int:
```

```javascript
export function blockedPaths(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
blocked_paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == 2
blocked_paths([[1]]) == 0
blocked_paths([[0]]) == 1
```

The center 1 removes the paths that would step on it. Two paths remain: along the top and down the right side, and down the left side and across the bottom. A blocked only cell is 0. An open only cell is 1.

## Constraints

- Cells are integers. `1` is blocked and `0` is open.
- The grid is nonempty and rectangular.
- Moves are only right or down. Leave `grid` unchanged.

## In the interview

Path count adds the cell above to the cell on the left. What do you write instead when the cell you are filling is blocked?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 155
```
