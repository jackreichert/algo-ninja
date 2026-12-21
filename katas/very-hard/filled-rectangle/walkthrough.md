# Walkthrough: Filled rectangle

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the area of the largest solid rectangle of ones, not the largest square.

### Gotchas

- Stopping at the largest square misses the 2 by 3 block. Side length is the wrong shape.
- Forgetting to reset a bar when the cell is `"0"` lets a rectangle jump a gap.

## 2. The solutions

### Slow version

Try every pair of rows and every pair of columns and test that the block is all ones. That is a high power of the grid size.

### Insight

Fix the bottom row. Heights are the vertical runs ending there. Bar span, the increasing stack, finds the largest rectangle under those heights in one pass. Move the bottom down and keep the best area.

### Walk the sample

- After two data rows the right side is not yet tall enough for area 6.
- The third row's heights are `3, 1, 3, 2, 2`. Columns of height at least 2 span three columns. Area `2 * 3 = 6`.
- A later row breaks that run with zeros, and no larger area appears.

### Cost

Each row builds a histogram and runs a linear stack. Overall work is proportional to the number of cells.

## 3. The code

```python
def filled_rectangle(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0

    def histogram(heights: list[int]) -> int:
        # The extra 0 flushes every bar still waiting on the stack.
        stack = [-1]
        best = 0
        extended = [*heights, 0]
        for index, height in enumerate(extended):
            while stack[-1] != -1 and heights[stack[-1]] >= height:
                bar = heights[stack.pop()]
                width = index - stack[-1] - 1
                area = bar * width
                if area > best:
                    best = area
            stack.append(index)
        return best

    cols = len(grid[0])
    heights = [0] * cols
    best = 0
    for row in grid:
        for col in range(cols):
            heights[col] = heights[col] + 1 if row[col] == "1" else 0
        area = histogram(heights)
        if area > best:
            best = area
    return best
```

## Follow-ups

What changes if you wanted the largest square and the largest rectangle from one pass?

How would the histogram differ if a rectangle could wrap around the side of the grid?
