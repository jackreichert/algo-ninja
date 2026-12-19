import heapq


def cheapest_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
    if towns < 1:
        raise ValueError("towns must be at least 1")
    if not (0 <= start < towns and 0 <= end < towns):
        raise ValueError("town out of range")
    graph: list[list[tuple[int, int]]] = [[] for _ in range(towns)]
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 3:
            raise ValueError("a road needs two towns and a cost")
        src, dst, cost = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        if cost < 0:
            raise ValueError("cost must be non-negative")
        graph[src].append((dst, cost))
    best: list[int | None] = [None] * towns
    best[start] = 0
    heap = [(0, start)]
    while heap:
        cost, town = heapq.heappop(heap)
        if best[town] != cost:
            continue
        if town == end:
            return cost
        for nxt, step in graph[town]:
            nxt_cost = cost + step
            # A zero toll must be strictly cheaper before the town is opened again.
            if best[nxt] is None or nxt_cost < best[nxt]:
                best[nxt] = nxt_cost
                heapq.heappush(heap, (nxt_cost, nxt))
    return None
