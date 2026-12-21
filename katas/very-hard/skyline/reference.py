import heapq
from collections import Counter


def skyline(buildings: list[list[int]]) -> list[list[int]]:
    # Apply every start and end at x before reading the live height.
    events = []
    for left, right, height in buildings:
        events.append((left, 0, height))
        events.append((right, 1, height))
    events.sort()
    active = Counter({0: 1})
    heap = [0]
    out = []
    index = 0
    while index < len(events):
        x = events[index][0]
        while index < len(events) and events[index][0] == x:
            _, kind, height = events[index]
            if kind == 0:
                active[height] += 1
                heapq.heappush(heap, -height)
            else:
                active[height] -= 1
            index += 1
        while heap and active[-heap[0]] == 0:
            heapq.heappop(heap)
        height = -heap[0]
        if not out or out[-1][1] != height:
            out.append([x, height])
    return out
