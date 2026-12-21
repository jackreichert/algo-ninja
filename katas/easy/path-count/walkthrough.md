# Walkthrough: Path count

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of right-or-down paths from the top left to the bottom right of an open grid.

### Gotchas

- Counting the steps instead of the paths returns `rows + cols - 2`. A 3 by 7 grid has 8 steps and 28 paths.
- Treating a 1 by 1 grid as zero paths is wrong. The start is the finish, and there is one empty path.

## 2. The solutions

### Slow version

Recurse to the right and downward, and add the leaves that hit the finish. Without memory that recounts every shared prefix.

### Insight

The first row and the first column are 1s. Every interior cell is the sum of the cell above and the cell to the left. One rolling row is enough, because the left neighbor was just updated and the value you overwrite was the cell above.

### Walk 3 by 2

- Start with ways `[1, 1]`, the only row of a 1 by 2 grid.
- The next row becomes `[1, 2]`.
- The last row becomes `[1, 3]`.
- Three sequences: right then down then down, down then right then down, and down then down then right.

### Cost

Work proportional to `rows * cols`, and extra memory proportional to the width.

## 3. The code

```python
def path_count(rows: int, cols: int) -> int:
    ways = [1] * cols
    for _ in range(1, rows):
        for col in range(1, cols):
            ways[col] += ways[col - 1]
    return ways[-1]
```

## Follow-ups

Blocked paths, kata 155, puts walls on this same grid. Which cells become zero, and which addition do you skip?

What is the closed form, and why is the rolling row safer in JavaScript once the count no longer fits in a 53-bit integer?
