# Walkthrough: Cheapest route

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Return the cheapest toll from one town to another on a directed graph. Every toll is zero or positive. Return none when the goal cannot be reached.

### Gotchas

- Counting hops. That is the shortest route only when every toll is equal. Kata 52 is that grid.
- Returning the first time a road touches the goal. A later route can arrive cheaper. Return when the goal comes off the heap.
- Leaving a stale heap entry in play. After you settle a town, an older entry for that town is junk.
- A negative toll. The first settle is no longer final, and this heap walk is the wrong tool.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Repeat a scan of every town and extend the unsettled town with the smallest toll. That is the same algorithm. The scan costs O(n) per town, so the whole walk is quadratic in the towns.

### Insight

A heap stores `(toll so far, town)`. Pop the smallest toll. If that town was already settled with this same toll, skip a stale entry by comparing with the best toll you have recorded. Otherwise settle it. If it is the goal, return. Then relax each outgoing road: a cheaper toll to a neighbor goes back on the heap.

### Walk the sample roads, `0` to `3`

Settle `0` at toll 0. Relax `1` to 1 and `2` to 4. Settle `1`. Relax `2` to 2 and `3` to 7. Settle `2`. Relax `3` to 4. Settle `3` and return 4.

`0-2-3` would have cost 6. It loses when `2` is reached through `1`.

### Cost

- Time: O((n + m) log n) with a binary heap. n is the towns, m is the roads.
- Memory: O(n + m) for the lists and the heap.

## 3. The code

Write the best version on the sheet. The lesser version is here because an interview still asks to see it.

### Best solution

```python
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
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `cheapest_route`. This version scans for the next town instead of using a heap. On a valid graph it returns the same toll.

```python
def cheapest_route_slow(towns, roads, start, end):
    graph = [[] for _ in range(towns)]
    for src, dst, cost in roads:
        graph[src].append((dst, cost))
    dist = [None] * towns
    dist[start] = 0
    settled = [False] * towns
    for _ in range(towns):
        town = None
        for item in range(towns):
            if settled[item] or dist[item] is None:
                continue
            if town is None or dist[item] < dist[town]:
                town = item
        if town is None:
            break
        if town == end:
            return dist[end]
        settled[town] = True
        for nxt, step in graph[town]:
            nxt_cost = dist[town] + step
            if dist[nxt] is None or nxt_cost < dist[nxt]:
                dist[nxt] = nxt_cost
    return dist[end]
```

## Follow-ups

- Return the towns on the route, not only the toll. Store the previous town each time you relax.
- Several goals: return when the first of them comes off the heap.
- A negative toll needs a different walk. This one can loop or stop early.

## Close the interview

"I settle the cheapest unsettled town, then I relax its roads. A heap picks that town. Tolls never go negative, so the first time I settle the goal I am done."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
