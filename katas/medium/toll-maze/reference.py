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
