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
