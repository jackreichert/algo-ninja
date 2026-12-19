from collections import deque


def pipe_flow(towns: int, pipes: list[list[int]], source: int, sink: int) -> int:
    if type(towns) is not int or towns < 1:
        raise ValueError("towns must be at least 1")
    if any(type(value) is not int for value in (source, sink)) or not (0 <= source < towns and 0 <= sink < towns):
        raise ValueError("town out of range")
    cap = [[0] * towns for _ in range(towns)]
    for pipe in pipes:
        if not isinstance(pipe, (list, tuple)) or len(pipe) != 3:
            raise ValueError("a pipe needs two towns and an amount")
        src, dst, amount = pipe
        if any(type(value) is not int for value in pipe):
            raise ValueError("pipe entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        if amount < 0:
            raise ValueError("amount must be non-negative")
        cap[src][dst] += amount
    if source == sink:
        return 0
    total = 0
    while True:
        parent = [-1] * towns
        parent[source] = source
        queue: deque[int] = deque([source])
        while queue and parent[sink] == -1:
            town = queue.popleft()
            for nxt in range(towns):
                if parent[nxt] == -1 and cap[town][nxt] > 0:
                    parent[nxt] = town
                    queue.append(nxt)
        if parent[sink] == -1:
            return total
        flow = None
        town = sink
        while town != source:
            prev = parent[town]
            room = cap[prev][town]
            flow = room if flow is None else min(flow, room)
            town = prev
        assert flow is not None
        town = sink
        while town != source:
            prev = parent[town]
            cap[prev][town] -= flow
            # The reverse pipe is the water you can give back. A later path may need that room.
            cap[town][prev] += flow
            town = prev
        total += flow
