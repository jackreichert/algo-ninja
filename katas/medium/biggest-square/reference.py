def biggest_square(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows = len(grid)
    cols = len(grid[0])
    side = 0
    above = [0] * cols
    for row in range(rows):
        corner = 0
        for col in range(cols):
            saved = above[col]
            if grid[row][col] == "1":
                if row == 0 or col == 0:
                    above[col] = 1
                else:
                    above[col] = min(above[col], above[col - 1], corner) + 1
                if above[col] > side:
                    side = above[col]
            else:
                above[col] = 0
            corner = saved
    return side * side
