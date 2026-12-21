# Biggest square

`grid` is a rectangle of the characters `"0"` and `"1"`. Return the area of the largest solid square of ones. A square of side 1 has area 1. If there is no one, return 0.

The result is the area, not the side length. A wide rectangle of ones counts only as large as the biggest square inside it. Leave `grid` unchanged.

## Contract

```python
def biggest_square(grid: list[list[str]]) -> int:
```

```javascript
export function biggestSquare(grid) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
biggest_square([
    ["1", "0", "1", "0", "0"],
    ["1", "0", "1", "1", "1"],
    ["1", "1", "1", "1", "1"],
    ["1", "0", "0", "1", "0"],
]) == 4
biggest_square([["0"]]) == 0
biggest_square([["1"]]) == 1
```

The ones in the lower right form a 2 by 2 square, so the area is 4. The left column is four ones tall, but it is only one column wide, so it is a square of area 1. `"0"` alone has no square of ones.

## Constraints

- Every cell is the character `"0"` or `"1"`, not the integer 0 or 1.
- An empty grid has area 0.
- The answer is the area, `side * side`.

## In the interview

The cell at the bottom right of a square is a one only if three neighboring squares can shrink to a common size. Which three cells are those?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 152
```
