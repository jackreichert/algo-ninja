# Sealed region

`grid` contains `X` and `O`. An `O` that can reach the border, moving up, down, left, or right through other `O` cells, stays `O`. Every other `O` becomes `X`.

Open wings, kata 54, counts regions. This rewrites the regions that cannot escape. Four-connected does not include diagonals. Return a new grid. A border `O` stays, even if the other sides are `X`.

## Contract

```python
def sealed_region(grid: list[list[str]]) -> list[list[str]]:
```

```javascript
export function sealedRegion(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
sealed_region([["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]]) == [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]
sealed_region([["O"]]) == [["O"]]
```

The center `O` cannot reach the border, so it becomes `X`. A one-cell `O` is already on the border, so it stays `O`.

## Constraints

- Moves are four directions. A diagonal `O` is not a connection.
- Return a new grid. Leave the input unchanged.
- Only `O` cells that cannot reach the border change.

## In the interview

Open wings counts every region. Which regions do you refuse to rewrite, and how do you find them without scanning the center first?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 107
```
