# Queen board

Place `n` queens on an `n` by `n` board so that no two share a row, a column, or a diagonal. Return how many ways to do that. Rotations and reflections are different placements. They are not the same way.

`n` may be 0. There is one way to place nothing on an empty board, so the count is 1. Two queens on a 2 by 2 board cannot avoid a diagonal, so the count is 0. The result is a count, not a list of boards.

## Contract

```python
def queen_board(n: int) -> int:
```

```javascript
export function queenBoard(n) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
queen_board(4) == 2
queen_board(1) == 1
queen_board(2) == 0
queen_board(8) == 92
queen_board(0) == 1
```

Four queens have two solutions. One queen has one solution, the single cell. Two queens have none. Eight queens have 92. Zero queens have one empty placement, not zero.

## Constraints

- `n` is an integer from 0 through 8 in the tests. Eight is enough to show the count 92.
- Queens attack whole rows, columns, and both diagonal directions.
- Mirror images count separately.

## In the interview

Once each row holds one queen, which three sets tell you that a column is illegal before you place her?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 158
```
