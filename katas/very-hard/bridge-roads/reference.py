def bridge_roads(towns: int, roads: list[list[int]]) -> list[list[int]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(towns)]
    for edge_id, (left, right) in enumerate(roads):
        adj[left].append((right, edge_id))
        adj[right].append((left, edge_id))
    disc = [-1] * towns
    low = [0] * towns
    time = 0
    bridges: list[list[int]] = []

    def dfs(town: int, parent_edge: int) -> None:
        nonlocal time
        disc[town] = time
        low[town] = time
        time += 1
        for nxt, edge_id in adj[town]:
            if edge_id == parent_edge:
                continue
            if disc[nxt] == -1:
                dfs(nxt, edge_id)
                low[town] = min(low[town], low[nxt])
                if low[nxt] > disc[town]:
                    bridges.append([min(town, nxt), max(town, nxt)])
            else:
                low[town] = min(low[town], disc[nxt])

    for town in range(towns):
        if disc[town] == -1:
            dfs(town, -1)
    bridges.sort()
    return bridges
