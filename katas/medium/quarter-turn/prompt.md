# Quarter turn

Rotate a square grid of integers a quarter turn clockwise.

## What you are given

The grid is a list of rows. Each row is a list of integers. Row 0 is the top row. Inside a row, column 0 is the left cell.

A quarter turn clockwise moves every value to a new cell. Take each old row from the top row downward. Read that row from left to right, and write it downward as a new column. The top old row becomes the rightmost new column. The next old row becomes the column just to the left of that. The bottom old row becomes the leftmost new column.

The turn is clockwise. It is not a mirror, and it is not a quarter turn the other way. A 1 by 1 grid stays as it is. The center of an odd-sized grid stays in the center.

Return a new grid. Do not reorder the caller's rows, and do not write new values into them.

## Contract

```python
def quarter_turn(grid: list[list[int]]) -> list[list[int]]:
```

```javascript
export function quarterTurn(grid) {}
```

Return the rotated grid. It has the same number of rows and the same number of columns as the input.

An empty grid has no rows. Return `[]`.

Raise `ValueError` when any row's length is not the number of rows. A rectangle that is not a square fails. The grid has to be square before you rotate it.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```text
1 2      becomes      3 1
3 4                   4 2
```

```python
quarter_turn([[1, 2], [3, 4]]) == [[3, 1], [4, 2]]
quarter_turn([[5]]) == [[5]]
quarter_turn([]) == []
```

The old top row `1 2`, read left to right, is the new right column, read top to bottom. The old bottom row `3 4` is the new left column, read top to bottom. `1` was the top-left cell and moves to the top of the last column. `3` was the bottom-left cell and moves to the top of the first column.

```text
8 1 6      becomes      4 3 8
3 5 7                   9 5 1
4 9 2                   2 7 6
```

```python
quarter_turn([[8, 1, 6], [3, 5, 7], [4, 9, 2]]) == [[4, 3, 8], [9, 5, 1], [2, 7, 6]]
```

The old top row `8 1 6` becomes the new right column. The old middle row `3 5 7` becomes the new middle column. The old bottom row `4 9 2` becomes the new left column. `5` stays in the center.

After that call, the input is still `[[8, 1, 6], [3, 5, 7], [4, 9, 2]]`.

`[[1, 2, 3], [4, 5, 6]]` has two rows of length 3. That is not a square. It raises `ValueError`.

## Constraints

- `0 <= n <= 200` for an `n` by `n` grid.
- Aim for one pass over the cells.

## In the interview

Suppose the caller requires an in-place rotation with constant extra space. How would you test your design on grids of odd and even sizes?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 55
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
