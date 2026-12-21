import heapq

def alien_order(words: list[str]) -> str:
    graph: dict[str, set[str]] = {}
    indeg: dict[str, int] = {}
    for word in words:
        for char in word:
            indeg.setdefault(char, 0)
            graph.setdefault(char, set())
    for prev, nxt in zip(words, words[1:]):
        if len(prev) > len(nxt) and prev.startswith(nxt):
            return ""
        for left, right in zip(prev, nxt):
            if left != right:
                if right not in graph[left]:
                    graph[left].add(right)
                    indeg[right] += 1
                break
    ready = [char for char, degree in indeg.items() if degree == 0]
    heapq.heapify(ready)
    order: list[str] = []
    while ready:
        char = heapq.heappop(ready)
        order.append(char)
        for nxt in graph[char]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                heapq.heappush(ready, nxt)
    if len(order) != len(indeg):
        return ""
    return "".join(order)
