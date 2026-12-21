# Walkthrough: Gate times

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: distance from each empty room to the nearest gate, in a new grid.

### Gotchas

- Starting from the rooms instead of the gates still works, but a wall must not be crossed. A room blocked off stays `-1`.
- Writing into the caller's grid mutates the input. Copy first.

## 2. The solutions

### Slow version

From each empty room, search for the nearest gate. Rooms that share a corridor repeat the same walk.

### Insight

Put every gate in the queue at distance 0. Walk four directions. When the neighbor is `-1`, write one more than the current distance and enqueue it. The first write is the shortest, so later visits see a number, not `-1`, and stop.

### Walk `[[-1, 0, -2], [-1, -1, -1]]`

- Queue the gate. Left becomes 1. Down becomes 1.
- From the left 1, down becomes 2. From the middle 1, right becomes 2.
- The wall stays `-2`. The result is `[[1, 0, -2], [2, 1, 2]]`.

### Cost

Proportional to the number of cells.

## 3. The code

```python
from collections import deque

def gate_times(grid: list[list[int]]) -> list[list[int]]:
    rows = len(grid)
    cols = len(grid[0])
    out = [row[:] for row in grid]
    queue: deque[tuple[int, int]] = deque()
    for row in range(rows):
        for col in range(cols):
            if out[row][col] == 0:
                queue.append((row, col))
    while queue:
        row, col = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr = row + dr
            nc = col + dc
            if 0 <= nr < rows and 0 <= nc < cols and out[nr][nc] == -1:
                out[nr][nc] = out[row][col] + 1
                queue.append((nr, nc))
    return out
```

## Follow-ups

What do you return when the grid has rooms but no gate?

How would you also return which gate is nearest when two gates tie?
