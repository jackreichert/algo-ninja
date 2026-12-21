def all_pairs(grid: list[list[int | None]]) -> list[list[int | None]]:
    # Floyd fills every pair. None stays None until a real path appears.
    dist = [[cell for cell in row] for row in grid]
    cities = len(dist)
    for mid in range(cities):
        for src in range(cities):
            through = dist[src][mid]
            if through is None:
                continue
            for dst in range(cities):
                hop = dist[mid][dst]
                if hop is None:
                    continue
                cand = through + hop
                if dist[src][dst] is None or cand < dist[src][dst]:
                    dist[src][dst] = cand
    return dist
