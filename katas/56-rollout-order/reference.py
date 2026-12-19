import heapq
from collections import defaultdict


def rollout_order(features: list[str], deps: list[tuple[str, str]]) -> list[str] | None:
    if len(set(features)) != len(features):
        return None
    names = set(features)
    outgoing: dict[str, list[str]] = defaultdict(list)
    indegree = {name: 0 for name in features}
    seen: set[tuple[str, str]] = set()
    for before, after in deps:
        if before not in names or after not in names or before == after:
            return None
        edge = (before, after)
        if edge in seen:
            continue
        seen.add(edge)
        outgoing[before].append(after)
        indegree[after] += 1
    ready = [name for name, degree in indegree.items() if degree == 0]
    heapq.heapify(ready)
    order: list[str] = []
    while ready:
        name = heapq.heappop(ready)
        order.append(name)
        for nxt in outgoing[name]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                heapq.heappush(ready, nxt)
    if len(order) != len(features):
        return None
    return order
