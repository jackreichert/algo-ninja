# Walkthrough: Blocked paths

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of right-or-down paths that never enter a 1.

### Gotchas

- Treating a blocked start like an open start lets the first cell contribute 1. The contract says a blocked start is 0.
- Adding through a blocked neighbor lets paths sneak across the wall. A blocked cell must stay 0.

## 2. The solutions

### Slow version

Search right and down, refuse blocked cells, and count the times you reach the finish. Shared prefixes are recounted.

### Insight

Same recurrence as path count, with two extra rules. A blocked cell is zero. If the start or finish is blocked, the whole answer is zero. Otherwise the start is one way.

### Walk the sample

- Start is open, so it holds 1.
- The center is blocked and holds 0.
- Finish receives 1 from above and 1 from the left. The total is 2.

### Cost

One pass over the cells, and a table the size of the grid.

## 3. The code

```python
def blocked_paths(grid: list[list[int]]) -> int:
    rows = len(grid)
    cols = len(grid[0])
    if grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1:
        return 0
    ways = [[0] * cols for _ in range(rows)]
    ways[0][0] = 1
    for row in range(rows):
        for col in range(cols):
            if row == 0 and col == 0:
                continue
            if grid[row][col] == 1:
                continue
            if row:
                ways[row][col] += ways[row - 1][col]
            if col:
                ways[row][col] += ways[row][col - 1]
    return ways[rows - 1][cols - 1]
```

## Follow-ups

Cheap path, the next kata, adds a toll to each open step. What does the cell store instead of a count?

What do you return if every path is blocked somewhere in the middle, while the start and finish are open?
