from collections import deque


def grid_distance(plan: list[str]) -> int | None:
    if not plan:
        raise ValueError("empty plan")
    rows = len(plan)
    cols = len(plan[0])
    start = None
    end = None
    for row, line in enumerate(plan):
        if len(line) != cols:
            raise ValueError("ragged plan")
        for col, cell in enumerate(line):
            if cell not in ".#SE":
                raise ValueError("bad cell")
            if cell == "S":
                if start is not None:
                    raise ValueError("multiple starts")
                start = (row, col)
            elif cell == "E":
                if end is not None:
                    raise ValueError("multiple ends")
                end = (row, col)
    if start is None or end is None:
        raise ValueError("missing start or end")
    seen = {start}
    queue = deque([(start[0], start[1], 0)])
    while queue:
        y, x, steps = queue.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny = y + dy
            nx = x + dx
            if not (0 <= ny < rows and 0 <= nx < cols):
                continue
            if (ny, nx) in seen or plan[ny][nx] == "#":
                continue
            if (ny, nx) == end:
                return steps + 1
            seen.add((ny, nx))
            queue.append((ny, nx, steps + 1))
    return None
