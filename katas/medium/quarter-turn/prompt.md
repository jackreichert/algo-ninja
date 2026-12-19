# Quarter turn

A square grid of integers turns 90 degrees clockwise. Return the turned grid. This grid is storage. You are not walking it as a graph.

## Contract

```python
def quarter_turn(grid: list[list[int]]) -> list[list[int]]:
```

```javascript
export function quarterTurn(grid) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return a new grid. Do not change `grid`. An empty grid returns an empty grid. Raise `ValueError` when a row length differs from the number of rows.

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

Turn the grid in place, using the four cells that rotate into each other. Which cell do you save in a temporary, and where does the layer's boundary stop?

```bash
uv run dojo test 55
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
