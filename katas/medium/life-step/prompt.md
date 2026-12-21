# Life step

`board` is a grid of `0` and `1`. Return a new board after one step of Life. `1` is live and `0` is dead.

A live cell with two or three live neighbors stays live. A dead cell with exactly three live neighbors becomes live. Every other cell is dead. Count all eight neighbors, and do not count the cell itself. Neighbors off the board are dead. Read every count from the input board.

## Contract

```python
def life_step(board: list[list[int]]) -> list[list[int]]:
```

```javascript
export function lifeStep(board) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
life_step([[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]) == [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]]
```

The live cell at the top has only one live neighbor, so it dies. The dead cell at row 1, column 0 has three live neighbors, so it is born. A cell you just wrote does not count as a neighbor for the rest of this step.

## Constraints

- The board is rectangular. Cells are `0` or `1`.
- Up to `100` rows and `100` columns.
- Leave `board` unchanged. An empty board stays empty.

## In the interview

A live cell with four live neighbors dies, and a dead cell with four stays dead. Which neighbor counts keep a cell live?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 178
```
