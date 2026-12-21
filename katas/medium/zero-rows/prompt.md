# Zero rows

`grid` is a matrix of integers. Return a new matrix. Wherever `grid[r][c]` is `0`, row `r` and column `c` of the result are entirely `0`.

Every other cell keeps its value. A zero you write does not create a new row or column to clear. Read the zeros from the input, then write the result. An empty grid stays empty.

## Contract

```python
def zero_rows(grid: list[list[int]]) -> list[list[int]]:
```

```javascript
export function zeroRows(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
zero_rows([[1, 1, 1], [1, 0, 1], [1, 1, 1]]) == [[1, 0, 1], [0, 0, 0], [1, 0, 1]]
zero_rows([[0, 1]]) == [[0, 0]]
```

`[[0, 1]]` has a zero in column 0. That column becomes zero, and so does the only row. The `1` does not survive. The center zero in the square clears its row and its column only.

## Constraints

- The grid is rectangular. Cells are integers.
- Up to `200` rows and `200` columns.
- Leave `grid` unchanged.

## In the interview

If you clear rows while you are still scanning, which later zeros can you miss?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 177
```
