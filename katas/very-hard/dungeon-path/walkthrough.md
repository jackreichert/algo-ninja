# Walkthrough: Dungeon path

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum positive starting health so that some right-or-down path stays at least 1 after every cell.

### Gotchas

- Summing the path and then repairing a negative total ignores a dip in the middle. Health is checked after every cell, not only at the end.
- A cell of 0 still requires the arrival health to be at least 1. Starting at 0 is never legal.

## 2. The solutions

### Slow version

Search every right-or-down path, track the lowest health it reaches, and convert that low point into a starting value. The number of paths is exponential.

### Insight

From the exit, the future is fixed. The health needed before a cell is one more than what the next cell will demand, minus this cell's value, and never less than 1. Take the neighbor that demands less.

### Walk `[[-3]]`

- The princess, or the exit, must be left at health 1.
- Before adding `-3`, health must be `1 - (-3) = 4`.
- `[[0]]` gives `1 - 0 = 1`.

### Cost

One pass over the grid, and a table the size of the grid.

## 3. The code

```python
def dungeon_path(grid: list[list[int]]) -> int:
    rows = len(grid)
    cols = len(grid[0])
    need = [[1] * cols for _ in range(rows)]
    for row in range(rows - 1, -1, -1):
        for col in range(cols - 1, -1, -1):
            if row == rows - 1 and col == cols - 1:
                onward = 1
            elif row == rows - 1:
                onward = need[row][col + 1]
            elif col == cols - 1:
                onward = need[row + 1][col]
            else:
                onward = min(need[row + 1][col], need[row][col + 1])
            health = onward - grid[row][col]
            need[row][col] = health if health > 1 else 1
    return need[0][0]
```

## Follow-ups

What would you change if a move left or up were also legal, so the path could loop?

How would you return the starting health and one path that achieves it?
