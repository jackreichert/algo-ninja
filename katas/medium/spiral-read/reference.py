def spiral_read(grid: list[list[int]]) -> list[int]:
    if not grid or not grid[0]:
        return []
    out: list[int] = []
    top = 0
    bottom = len(grid) - 1
    left = 0
    right = len(grid[0]) - 1
    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            out.append(grid[top][col])
        top += 1
        for row in range(top, bottom + 1):
            out.append(grid[row][right])
        right -= 1
        if top <= bottom:
            for col in range(right, left - 1, -1):
                out.append(grid[bottom][col])
            bottom -= 1
        if left <= right:
            for row in range(bottom, top - 1, -1):
                out.append(grid[row][left])
            left += 1
    return out
