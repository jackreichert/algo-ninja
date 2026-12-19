def count_open_wings(plan: list[str]) -> int:
    if not plan:
        return 0
    rows = len(plan)
    cols = len(plan[0])
    for row in plan:
        if len(row) != cols:
            raise ValueError("ragged plan")
        if any(cell not in ".#" for cell in row):
            raise ValueError("bad cell")
    seen = [[False] * cols for _ in range(rows)]
    wings = 0
    for row in range(rows):
        for col in range(cols):
            if plan[row][col] != "." or seen[row][col]:
                continue
            wings += 1
            stack = [(row, col)]
            seen[row][col] = True
            while stack:
                y, x = stack.pop()
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ny = y + dy
                    nx = x + dx
                    if not (0 <= ny < rows and 0 <= nx < cols):
                        continue
                    if seen[ny][nx] or plan[ny][nx] != ".":
                        continue
                    seen[ny][nx] = True
                    stack.append((ny, nx))
    return wings
