# Walkthrough: Spiral read

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: one clockwise list. An empty grid is `[]`.

### Gotchas

- Reading the bottom row of a single-row grid after the top row duplicates every value.
- Walking down the right column includes the corner already taken by the top row if you do not shrink the top first.

## 2. The solutions

### Slow version

Mark visited cells and at each step prefer right, then down, then left, then up. That works and needs a visited grid.

### Insight

The ring is four sides of a shrinking rectangle. Read a side only when that side still exists. A single remaining row is only the top read. A single remaining column is only the right read.

### Walk `[[1, 2, 3], [4, 5, 6], [7, 8, 9]]`

- Top: `1, 2, 3`. Right: `6, 9`. Bottom: `8, 7`. Left: `4`.
- The last cell is `5`.
- The list is `[1, 2, 3, 6, 9, 8, 7, 4, 5]`.

### Cost

Each cell is appended once.

## 3. The code

```python
def spiral_read(grid: list[list[int]]) -> list[int]:
    if not grid or not grid[0]:
        return []
    out: list[int] = []
    top = 0
    bottom = len(grid) - 1
    left = 0
    right = len(grid[0]) - 1
    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            out.append(grid[top][col])
        top += 1
        for row in range(top, bottom + 1):
            out.append(grid[row][right])
        right -= 1
        if top <= bottom:
            for col in range(right, left - 1, -1):
                out.append(grid[bottom][col])
            bottom -= 1
        if left <= right:
            for row in range(bottom, top - 1, -1):
                out.append(grid[row][left])
            left += 1
    return out
```

## Follow-ups

What does a single column return?

How do you stop the walk if the caller wants only the outer ring?
