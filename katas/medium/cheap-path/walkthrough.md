# Walkthrough: Cheap path

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum sum of a right-or-down path, including the start and the finish.

### Gotchas

- Forgetting to add the finish, or the start, drops a toll the contract includes.
- Taking the minimum of the two neighbors and forgetting to add the current cell reports a path that never paid for standing here.

## 2. The solutions

### Slow version

Enumerate every right-or-down path and keep the smallest sum. The paths share prefixes that you would rather add once.

### Insight

The cheapest way to reach a cell is the cheapest way to reach one of its two legal predecessors, plus this cell. Edges have a single predecessor. Fill from the top left so both predecessors are ready.

### Walk the sample

- Top row becomes `1, 4, 5`.
- Left column becomes `1, 2, 6`.
- The finish can come from the 5 above it or from the cell to its left. Either way the running cheapest arrival, plus the final 1, is 7.

### Cost

One pass over the cells, and a table the size of the grid.

## 3. The code

```python
def cheap_path(grid: list[list[int]]) -> int:
    rows = len(grid)
    cols = len(grid[0])
    cost = [[0] * cols for _ in range(rows)]
    cost[0][0] = grid[0][0]
    for col in range(1, cols):
        cost[0][col] = cost[0][col - 1] + grid[0][col]
    for row in range(1, rows):
        cost[row][0] = cost[row - 1][0] + grid[row][0]
        for col in range(1, cols):
            cheaper = cost[row - 1][col]
            if cost[row][col - 1] < cheaper:
                cheaper = cost[row][col - 1]
            cost[row][col] = cheaper + grid[row][col]
    return cost[rows - 1][cols - 1]
```

## Follow-ups

What breaks in this table if a toll may be negative?

Dungeon path also moves only right or down, but health may not hit zero. Why is the minimum sum not the same question?
