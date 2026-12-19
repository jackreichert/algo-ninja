from collections import deque


def mold_spread(grid: list[list[int]]) -> int:
    if not grid:
        return 0
    width = len(grid[0])
    if any(len(row) != width for row in grid):
        raise ValueError("ragged")
    ripe: deque[tuple[int, int, int]] = deque()
    fresh = 0
    for row, cells in enumerate(grid):
        for col, cell in enumerate(cells):
            if cell not in (0, 1, 2):
                raise ValueError("bad cell")
            if cell == 2:
                ripe.append((row, col, 0))
            elif cell == 1:
                fresh += 1
    minutes = 0
    seen = {(row, col) for row, col, _ in ripe}
    while ripe and fresh:
        row, col, minute = ripe.popleft()
        minutes = minute
        for next_row, next_col in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
            if not (0 <= next_row < len(grid) and 0 <= next_col < width):
                continue
            if (next_row, next_col) in seen or grid[next_row][next_col] != 1:
                continue
            seen.add((next_row, next_col))
            fresh -= 1
            ripe.append((next_row, next_col, minute + 1))
            minutes = minute + 1
    return -1 if fresh else minutes
