# Spiral read

Read `grid` in clockwise rings, starting at the top left. Return one list of the values.

Quarter turn, kata 55, rotates the grid. This does not build a rotated grid. It only reads. An empty grid returns `[]`. A single row is already the whole read.

## Contract

```python
def spiral_read(grid: list[list[int]]) -> list[int]:
```

```javascript
export function spiralRead(grid) {}
```

## Examples

```python
spiral_read([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [1, 2, 3, 6, 9, 8, 7, 4, 5]
spiral_read([[1, 2, 3, 4]]) == [1, 2, 3, 4]
spiral_read([]) == []
```

After the top row `1, 2, 3`, the next value is `6`, down the right side, not `4`. The center `5` is last. A single row has no side column to walk.

## Constraints

- Leave the input data unchanged.
- The grid is rectangular, or empty.
- Read clockwise: right, down, left, up.
- Do not return a rotated matrix.

## In the interview

How would you test for cells returned twice on a grid with one row or one column?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 108
```
