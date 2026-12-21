# Dungeon path

`grid` holds integers, positive or negative. From the top left you may move only right or down, until the bottom right. Health starts as a positive integer and must be at least 1 after every cell, including the first and the last. A cell is added to the health when you enter it. Return the smallest starting health that makes some path legal.

The result is not the health you have left at the end, and it is not the sum of the negative cells. A path that dips to 0 is illegal even if a later cell would have healed you. Leave `grid` unchanged.

## Contract

```python
def dungeon_path(grid: list[list[int]]) -> int:
```

```javascript
export function dungeonPath(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
dungeon_path([[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]) == 7
dungeon_path([[0]]) == 1
```

The single cell `0` does not hurt you, but health after the cell must still be at least 1, so the start is 1 rather than 0. On the larger grid, 7 is enough and 6 is not: some step would land on 0.

## Constraints

- The grid is nonempty and rectangular.
- Moves are only right or down.
- Health is an integer and must stay at least 1 after every cell.

## In the interview

Why does walking backward from the exit make the required health easier than walking forward from the entrance?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 151
```
