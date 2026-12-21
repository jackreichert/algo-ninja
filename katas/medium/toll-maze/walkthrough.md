# Walkthrough: Toll maze

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum sum of cells stood on, including the start.

### Gotchas

- Counting steps, as grid distance does, returns 2 for the two-by-two grid. The toll is 1.
- Forgetting to charge the start makes an all-zero path and a start of 1 look the same.

## 2. The solutions

### Slow version

Search every path and keep the cheapest sum. Branches explode.

### Insight

Weights are 0 or 1, paid when you enter a cell, with the start paid up front. A deque holds cells in cost order if every 0-step is pushed at the front and every 1-step at the back. Record a cell only when you improve its cost.

### Walk `[[0, 1], [1, 0]]`

- Start at cost 0.
- Right enters 1, cost 1. Down enters 1, cost 1.
- From either 1, the end is 0 and the total stays 1.

### Cost

Each cell is settled once. The work is proportional to the number of cells.

## 3. The code

```python
from collections import deque

def toll_maze(grid: list[list[int]]) -> int:
    rows = len(grid)
    cols = len(grid[0])
    unseen = rows * cols + 1
    dist = [[unseen] * cols for _ in range(rows)]
    dist[0][0] = grid[0][0]
    queue = deque([(0, 0)])
    while queue:
        row, col = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr = row + dr
            nc = col + dc
            if not (0 <= nr < rows and 0 <= nc < cols):
                continue
            cost = dist[row][col] + grid[nr][nc]
            if cost < dist[nr][nc]:
                dist[nr][nc] = cost
                if grid[nr][nc] == 0:
                    queue.appendleft((nr, nc))
                else:
                    queue.append((nr, nc))
    return dist[rows - 1][cols - 1]
```

## Follow-ups

What structure replaces the deque if a cell can cost more than 1?

Does the answer change if you are not allowed to enter the same cell twice? Why not, for these weights?
