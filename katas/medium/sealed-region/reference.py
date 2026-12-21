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
