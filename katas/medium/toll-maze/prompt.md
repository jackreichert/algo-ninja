# Toll maze

`grid` holds 0 and 1. Move up, down, left, or right. The cost of a path is the sum of the cells you stand on, including the start. Return the minimum cost from the top left to the bottom right.

Grid distance, kata 52, counts steps. Here a cell can cost 0 or 1, so a longer path of zeros can beat a short path of ones. The grid is nonempty. Return the cost, not the path.

## Contract

```python
def toll_maze(grid: list[list[int]]) -> int:
```

```javascript
export function tollMaze(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
toll_maze([[0, 1], [1, 0]]) == 1
toll_maze([[1]]) == 1
toll_maze([[0, 0, 0], [1, 1, 0]]) == 0
```

The path along the top of the third grid stands only on zeros, so the cost is 0. A one-cell grid of 1 costs 1 because the start counts. On `[[0, 1], [1, 0]]` every path stands on a single 1 besides the free start, so the cost is 1.

## Constraints

- The grid is nonempty and rectangular. Cells are 0 or 1.
- Include the start cell in the cost. Include the end cell too.
- Moves are four directions, and you may revisit only if that somehow helped, which a 0-1 cost never needs.

## In the interview

Grid distance treats every step as one. Which cells can you leave for free here, and how does that change the queue?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 105
```
