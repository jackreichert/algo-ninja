# Path count

An open grid has `rows` rows and `cols` columns. You start in the top left and must finish in the bottom right. Each step moves one cell right or one cell down. Return how many paths there are.

The result is a count of paths, not the length of one path. There are no blocked cells. A grid with a single row, or a single column, has exactly one path, because every step is forced.

## Contract

```python
def path_count(rows: int, cols: int) -> int:
```

```javascript
export function pathCount(rows, cols) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
path_count(3, 7) == 28
path_count(3, 2) == 3
path_count(1, 1) == 1
```

A 3 by 2 grid needs two moves down and one move right. The right move can sit in three slots: first, second, or third. That is 3, not 2. A 1 by 1 grid is already finished, so the count is 1 even though you take no steps. A 3 by 7 grid needs 2 downs and 6 rights, and there are 28 ways to order those moves.

## Constraints

- `rows` and `cols` are integers from 1 to 20, so the count fits in a JavaScript number.
- Moves are only right or down. No left, up, or diagonal.
- One row or one column means one path.

## In the interview

Every path on a 3 by 2 grid is a sequence of two downs and one right. Why is the count a binomial coefficient, and why is a one-row grid still 1?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 154
```
