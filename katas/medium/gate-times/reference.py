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
