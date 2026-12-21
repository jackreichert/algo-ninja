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
