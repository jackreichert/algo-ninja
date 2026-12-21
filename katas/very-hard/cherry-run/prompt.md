# Cherry run

Two collectors start on the top row of a grid of cherries, one in the left corner and one in the right corner. Return the most cherries they can gather on the way to the bottom row.

Each move, both collectors step exactly one row down. Each may also shift one column left, stay in the column, or shift one column right. A collector cannot leave the grid. Both must finish on the bottom row.

A cell's cherries are gathered once, even when both collectors land on it. Cells they never visit stay on the grid and do not count. This is not a path that may move up, and it is not one collector walking the grid twice.

On a single column both collectors share every cell, so each row counts once. On a single row there is no step down: gather the two corners, or the one cell when there is only one column. Leave `grid` unchanged.

## Contract

```python
def cherry_run(grid: list[list[int]]) -> int:
```

```javascript
export function cherryRun(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
cherry_run([[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]) == 24
cherry_run([[3, 1, 1], [2, 5, 1], [1, 5, 1], [2, 1, 1]]) == 20
cherry_run([[1]]) == 1
cherry_run([[1, 1], [1, 1]]) == 4
```

On the first grid the left collector takes `3, 2, 5, 2`. The right collector takes `1, 5, 5, 1`. Those eight cells are distinct, so the total is `24`.

The second grid is the same field with a `1` instead of the second `5`. The same walks now gather `12 + 8`, and no other pair of walks beats `20`. The whole grid sums to `24`, but the two walks cannot visit every cell.

On `[[1, 1], [1, 1]]` the collectors share no cell. Each row contributes both ones, so the total is `4`.

## Constraints

- The grid is rectangular and nonempty. Every row has the same number of columns.
- Values are nonnegative integers.
- Up to `70` rows and `70` columns.
- Leave `grid` unchanged.

## In the interview

Both collectors choose a column on the next row. Why does the state only need the pair of columns, not the path that got them there?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 157
```
