def cherry_run(grid: list[list[int]]) -> int:
    rows = len(grid)
    cols = len(grid[0])
    unreachable = -1
    best = [[unreachable] * cols for _ in range(cols)]
    if cols == 1:
        best[0][0] = grid[0][0]
    else:
        best[0][cols - 1] = grid[0][0] + grid[0][cols - 1]
    for row in range(1, rows):
        nxt = [[unreachable] * cols for _ in range(cols)]
        for left in range(cols):
            for right in range(cols):
                gathered = best[left][right]
                if gathered < 0:
                    continue
                for d_left in (-1, 0, 1):
                    for d_right in (-1, 0, 1):
                        next_left = left + d_left
                        next_right = right + d_right
                        if next_left < 0 or next_right < 0 or next_left >= cols or next_right >= cols:
                            continue
                        gained = grid[row][next_left]
                        if next_left != next_right:
                            gained += grid[row][next_right]
                        nxt[next_left][next_right] = max(nxt[next_left][next_right], gathered + gained)
        best = nxt
    return max(cell for line in best for cell in line)
