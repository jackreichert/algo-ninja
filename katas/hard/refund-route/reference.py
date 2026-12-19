def refund_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
    if type(towns) is not int or towns < 1:
        raise ValueError("towns must be at least 1")
    if any(type(value) is not int for value in (start, end)) or not (0 <= start < towns and 0 <= end < towns):
        raise ValueError("town out of range")
    edges: list[tuple[int, int, int]] = []
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 3:
            raise ValueError("a road needs two towns and a toll")
        src, dst, toll = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        edges.append((src, dst, toll))
    dist: list[int | None] = [None] * towns
    dist[start] = 0
    for _ in range(towns - 1):
        changed = False
        for src, dst, toll in edges:
            if dist[src] is None:
                continue
            cand = dist[src] + toll
            if dist[dst] is None or cand < dist[dst]:
                dist[dst] = cand
                changed = True
        if not changed:
            break
    infected = [False] * towns
    for src, dst, toll in edges:
        if dist[src] is None:
            continue
        cand = dist[src] + toll
        if dist[dst] is None or cand < dist[dst]:
            # A cheaper step after every town was relaxed means a negative cycle can still reach here.
            infected[dst] = True
    outgoing: list[list[int]] = [[] for _ in range(towns)]
    for src, dst, _toll in edges:
        outgoing[src].append(dst)
    stack = [town for town, flag in enumerate(infected) if flag]
    while stack:
        town = stack.pop()
        for nxt in outgoing[town]:
            if not infected[nxt]:
                infected[nxt] = True
                stack.append(nxt)
    if infected[end] or dist[end] is None:
        return None
    return dist[end]
