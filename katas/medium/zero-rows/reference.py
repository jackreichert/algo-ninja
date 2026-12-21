def zero_rows(grid: list[list[int]]) -> list[list[int]]:
    # Marks come from the input. Written zeros do not mark anything new.
    rows = len(grid)
    cols = len(grid[0]) if rows else 0
    marked_rows = set()
    marked_cols = set()
    for row in range(rows):
        for col in range(cols):
            if grid[row][col] == 0:
                marked_rows.add(row)
                marked_cols.add(col)
    out = []
    for row in range(rows):
        out.append(
            [
                0 if row in marked_rows or col in marked_cols else grid[row][col]
                for col in range(cols)
            ]
        )
    return out
