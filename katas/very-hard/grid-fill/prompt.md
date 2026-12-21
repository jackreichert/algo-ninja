# Grid fill

`board` is a 9 by 9 grid. A `0` is an empty cell. Digits `1` through `9` are clues. Fill every empty cell so that each row, each column, and each 3 by 3 box holds each digit once.

The puzzle has one completion. Return that board. A clue never changes. This is not a count of how many boards exist, and it is not a check that the clues already form a finished grid. A finished grid is already its own answer.

Return a new board. Leave `board` unchanged.

## Contract

```python
def grid_fill(board: list[list[int]]) -> list[list[int]]:
```

```javascript
export function gridFill(board) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
puzzle = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
]
grid_fill(puzzle) == [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9],
]
```

The `5` in the top left is a clue, so it is still `5`. The zero beside it becomes `4`. Each row of the result is a permutation of `1` through `9`, and so is each column and each 3 by 3 box.

## Constraints

- The board is always 9 by 9.
- Clues are digits `1` through `9`. Empty cells are `0`.
- The clues do not already conflict, and exactly one completion exists.
- Leave `board` unchanged.

## In the interview

A digit can be absent from its row and still be illegal. Which second group, the column or the box, rejects it first in this puzzle?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 159
```
