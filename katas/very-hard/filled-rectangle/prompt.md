# Filled rectangle

`grid` is a rectangle of the characters `"0"` and `"1"`. Return the area of the largest solid rectangle of ones. The rectangle may be wider than it is tall. If there is no one, return 0.

This is not biggest square, which would discard a rectangle that is not a square. Bar span, kata 34, solves one row of heights. Treat each row here as the base of a histogram: the height of a column is how many ones sit in a vertical run ending on this row. Leave `grid` unchanged.

## Contract

```python
def filled_rectangle(grid: list[list[str]]) -> int:
```

```javascript
export function filledRectangle(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
filled_rectangle([
    ["1", "0", "1", "0", "0"],
    ["1", "0", "1", "1", "1"],
    ["1", "1", "1", "1", "1"],
    ["1", "0", "0", "1", "0"],
]) == 6
filled_rectangle([["0"]]) == 0
filled_rectangle([["1", "1"], ["1", "1"]]) == 4
```

The same grid whose largest square has area 4 contains a 2 by 3 block of ones. That rectangle has area 6. A single zero has area 0. The 2 by 2 block is both the largest square and the largest rectangle.

## Constraints

- Every cell is the character `"0"` or `"1"`.
- The rectangle must be solid ones. Zeros break a column's height.
- An empty grid has area 0.

## In the interview

Bar span already finds the largest rectangle under one histogram. What does each successive row of this grid add to that histogram?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 153
```
