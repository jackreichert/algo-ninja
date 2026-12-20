# Quarter turn

Rotate a square grid of integers 90 degrees clockwise.

## Contract

```python
def quarter_turn(grid: list[list[int]]) -> list[list[int]]:
```

```javascript
export function quarterTurn(grid) {}
```

Return a new grid of the same dimensions. Leave the input and its rows unchanged. An empty grid returns `[]`. Raise `ValueError` if any row has a different length from the number of rows.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
quarter_turn([[1, 2], [3, 4]]) == [[3, 1], [4, 2]]
quarter_turn([[5]]) == [[5]]
quarter_turn([]) == []
```

`1` moves to the top of the last column. `3` moves to the top of the first column.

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
