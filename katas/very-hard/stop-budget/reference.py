def stop_budget(
    cities: int,
    flights: list[list[int]],
    start: int,
    end: int,
    stops: int,
) -> int | None:
    # Each round reads the previous round, so a path cannot grow extra hops.
    dist: list[int | None] = [None] * cities
    dist[start] = 0
    for _ in range(stops + 1):
        nxt = dist[:]
        for src, dst, price in flights:
            if dist[src] is None:
                continue
            cand = dist[src] + price
            if nxt[dst] is None or cand < nxt[dst]:
                nxt[dst] = cand
        dist = nxt
    return dist[end]
