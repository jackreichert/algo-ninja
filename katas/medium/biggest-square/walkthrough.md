# Walkthrough: Biggest square

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the area of the largest square of character ones.

### Gotchas

- Returning the side instead of the area turns the sample into 2. The contract wants 4.
- Reading the cells as integers misses the ones, because the grid stores the characters `"0"` and `"1"`.

## 2. The solutions

### Slow version

For every cell and every side, test the square that ends there. That repeats the same rows many times.

### Insight

A square of side `s` ending here exists only when this cell is one and the three squares that end just above, just left, and on the diagonal are all at least `s - 1`. Store that side and keep the maximum.

### Walk the sample

- The left column becomes sides `1, 2, 3, 4` downward, but each of those squares has width 1.
- The 2 by 2 of ones near the bottom right reaches side 2.
- The area is `2 * 2 = 4`. No 3 by 3 block of ones exists.

### Cost

One pass over the grid, and one row of extra memory if you keep only the previous sides.

## 3. The code

```python
def biggest_square(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows = len(grid)
    cols = len(grid[0])
    side = 0
    above = [0] * cols
    for row in range(rows):
        corner = 0
        for col in range(cols):
            saved = above[col]
            if grid[row][col] == "1":
                if row == 0 or col == 0:
                    above[col] = 1
                else:
                    above[col] = min(above[col], above[col - 1], corner) + 1
                if above[col] > side:
                    side = above[col]
            else:
                above[col] = 0
            corner = saved
    return side * side
```

## Follow-ups

What would you return if the caller wanted the side length instead of the area?

How does the table change if the square may contain at most one zero?
