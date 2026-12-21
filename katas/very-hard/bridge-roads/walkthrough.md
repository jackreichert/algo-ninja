# Walkthrough: Bridge roads

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: edges not on any cycle, each written `[lo, hi]`, sorted.

### Gotchas

- Treating the parent town, rather than the parent edge, as the thing to skip marks one of two parallel edges as a tree edge and the other as unused. Both must count as a cycle.
- Forgetting a second component misses a bridge that does not touch town 0.

## 2. The solutions

### Slow version

For each edge, delete it and test whether its ends still meet. That is correct and repeats a search per edge.

### Insight

In a depth walk, record discovery time and the lowest discovery time reachable from this town by going down or across a back edge. Skip only the edge you arrived on, so a parallel edge still counts. If a child cannot reach back to this town's discovery time or earlier, the edge to that child is a bridge.

### Walk 4 towns, roads `0-1`, `1-2`, `2-0`, `1-3`

- The triangle has a back edge, so those three roads fail the bridge test.
- `1-3` has no way back. Record `[1, 3]`.

### Cost

One walk, proportional to towns plus roads.

## 3. The code

```python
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
```

## Follow-ups

What do you return for a straight line of three towns?

How do you list articulation towns, the towns whose removal disconnects the graph, with the same stamps?
