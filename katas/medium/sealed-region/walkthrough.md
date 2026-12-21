# Walkthrough: Sealed region

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: capture every `O` that cannot reach the border. Four-connected.

### Gotchas

- Flipping every `O` first, then restoring the border, is easy to get backward and can erase a safe `O`.
- Treating a diagonal touch as a path lets a corner `O` rescue a sealed one. Diagonals do not count.

## 2. The solutions

### Slow version

From each `O`, search for the border. That is correct and repeats work on the same region.

### Insight

The safe cells are exactly the `O` cells reachable from a border `O`. Flood those and mark them. Then sweep: an unmarked `O` becomes `X`, and a mark becomes `O` again. Copy the grid first.

### Walk the frame

- No border cell is `O`, so nothing is marked.
- The center `O` becomes `X`.
- The frame was already `X`.

### Cost

Proportional to the number of cells.

## 3. The code

```python
def sealed_region(grid: list[list[str]]) -> list[list[str]]:
    if not grid or not grid[0]:
        return [row[:] for row in grid]
    rows = len(grid)
    cols = len(grid[0])
    out = [row[:] for row in grid]

    def flood(start_row: int, start_col: int) -> None:
        stack = [(start_row, start_col)]
        while stack:
            row, col = stack.pop()
            if not (0 <= row < rows and 0 <= col < cols) or out[row][col] != "O":
                continue
            out[row][col] = "#"
            stack.extend(((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)))

    for row in range(rows):
        flood(row, 0)
        flood(row, cols - 1)
    for col in range(cols):
        flood(0, col)
        flood(rows - 1, col)
    for row in range(rows):
        for col in range(cols):
            if out[row][col] == "O":
                out[row][col] = "X"
            elif out[row][col] == "#":
                out[row][col] = "O"
    return out
```

## Follow-ups

What changes if the connection includes the four diagonals?

How do you count the sealed regions instead of rewriting them?
