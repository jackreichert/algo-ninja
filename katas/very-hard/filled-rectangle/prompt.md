# Filled rectangle

`grid` is a rectangle of the characters `"0"` and `"1"`. Return the area of the largest solid rectangle of ones. The rectangle may be wider than it is tall. If there is no one, return 0.

The rectangle must use consecutive rows and columns. Its sides follow the grid lines. Leave `grid` unchanged.

## Contract

```python
def filled_rectangle(grid: list[list[str]]) -> int:
```

```javascript
export function filledRectangle(grid) {}
```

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
- The rectangle must be solid ones.
- An empty grid has area 0.

## In the interview

What would you return if two different rectangles shared the maximum area and the caller wanted coordinates?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 153
```
