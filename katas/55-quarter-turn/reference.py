def quarter_turn(grid: list[list[int]]) -> list[list[int]]:
    if not grid:
        return []
    size = len(grid)
    if any(len(row) != size for row in grid):
        raise ValueError("not square")
    # (row, col) lands at (col, size - 1 - row). Read that source for each destination.
    return [[grid[size - 1 - col][row] for col in range(size)] for row in range(size)]
