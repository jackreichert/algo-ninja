# Walkthrough: Refund route

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The cheapest toll when refunds are allowed. No route, or a negative cycle that can reach the goal, returns None.

### Gotchas

- Stopping at the first finite toll, the way kata 83 does. A later refund can undercut it.
- Reporting a number when a negative cycle reaches the goal. Walking the loop again always beats that number.
- Treating a negative cycle that cannot reach the goal as fatal. The goal's toll can still be a number.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

List every simple route and take the cheapest. A negative cycle makes the simple-route list the wrong set: the cheap walks are the ones that loop.

### Insight

After towns - 1 rounds, a simple route has already been considered. One more cheaper step means a negative cycle. Follow the roads out of that step. The goal is safe only when those roads never reach it.

### Walk

Start at 0 and end at 2. Roads `0 -> 1` toll 1, `1 -> 2` toll -1, and `2 -> 1` toll -1. The loop between 1 and 2 can refund forever, and the goal sits on that loop, so the answer is None.

### Cost

- Time: O(towns * roads).
- Memory: O(towns) for the tolls and the cycle marks.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def refund_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
    if type(towns) is not int or towns < 1:
        raise ValueError("towns must be at least 1")
    if any(type(value) is not int for value in (start, end)) or not (0 <= start < towns and 0 <= end < towns):
        raise ValueError("town out of range")
    edges: list[tuple[int, int, int]] = []
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 3:
            raise ValueError("a road needs two towns and a toll")
        src, dst, toll = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        edges.append((src, dst, toll))
    dist: list[int | None] = [None] * towns
    dist[start] = 0
    for _ in range(towns - 1):
        changed = False
        for src, dst, toll in edges:
            if dist[src] is None:
                continue
            cand = dist[src] + toll
            if dist[dst] is None or cand < dist[dst]:
                dist[dst] = cand
                changed = True
        if not changed:
            break
    infected = [False] * towns
    for src, dst, toll in edges:
        if dist[src] is None:
            continue
        cand = dist[src] + toll
        if dist[dst] is None or cand < dist[dst]:
            # A cheaper step after every town was relaxed means a negative cycle can still reach here.
            infected[dst] = True
    outgoing: list[list[int]] = [[] for _ in range(towns)]
    for src, dst, _toll in edges:
        outgoing[src].append(dst)
    stack = [town for town, flag in enumerate(infected) if flag]
    while stack:
        town = stack.pop()
        for nxt in outgoing[town]:
            if not infected[nxt]:
                infected[nxt] = True
                stack.append(nxt)
    if infected[end] or dist[end] is None:
        return None
    return dist[end]
```

This is the same code as `reference.py`.

## Follow-ups

- Return one route along with the toll, when the toll is a number. Store the road that last improved each town.
- Every toll is zero or more again. Which earlier stop becomes legal, and which kata already uses it?

## Close the interview

"I relax every road once per town. A step that is still cheaper marks a negative cycle, and I follow that cycle outward. The goal on that walk has no fare."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
