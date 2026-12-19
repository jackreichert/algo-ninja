import heapq


def guided_route(plan: list[str]) -> int | None:
    if not plan:
        raise ValueError("empty plan")
    rows = len(plan)
    cols = len(plan[0])
    start = None
    end = None
    allowed = set(".#SE23456789")
    for row, line in enumerate(plan):
        if len(line) != cols or cols == 0:
            raise ValueError("ragged plan")
        for col, cell in enumerate(line):
            if cell not in allowed:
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

    def enter_cost(cell: str) -> int:
        if cell in ".E":
            return 1
        return int(cell)

    def remaining(row: int, col: int) -> int:
        return abs(row - end[0]) + abs(col - end[1])

    best = {start: 0}
    heap = [(remaining(start[0], start[1]), 0, start[0], start[1])]
    while heap:
        _estimate, cost, row, col = heapq.heappop(heap)
        if best.get((row, col)) != cost:
            continue
        if (row, col) == end:
            return cost
        for d_row, d_col in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nxt_row = row + d_row
            nxt_col = col + d_col
            if not (0 <= nxt_row < rows and 0 <= nxt_col < cols):
                continue
            cell = plan[nxt_row][nxt_col]
            if cell == "#" or cell == "S":
                continue
            nxt_cost = cost + enter_cost(cell)
            key = (nxt_row, nxt_col)
            if key in best and nxt_cost >= best[key]:
                continue
            best[key] = nxt_cost
            heapq.heappush(heap, (nxt_cost + remaining(nxt_row, nxt_col), nxt_cost, nxt_row, nxt_col))
    return None
