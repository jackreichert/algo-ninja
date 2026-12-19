# Walkthrough: Rollout order

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A topological order of a directed graph. An edge `before -> after` means `before` comes first. Ties break by name. A cycle, a self-edge, an unknown name, or a duplicate feature name has no answer.

### Gotchas

- Using a FIFO queue and calling the result "the" order. Any ready node is valid. This prompt asks for the lexicographically smallest, so the ready set must prefer the smallest name.
- Counting a duplicate edge twice.
- Treating a node that never appears as a dependency as absent. Isolated nodes start ready.
- Detecting a cycle only by visiting marks in a depth-first search and forgetting to return `None` when the output is short. Both searches can detect a cycle. The length check is the one that matches this loop.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every permutation and test the constraints. That is O(n!). It explains the spec. It is not the algorithm.

### Insight

A feature can ship when every predecessor has shipped. That is when its indegree hits zero.

Kahn's algorithm:

1. Count incoming edges.
2. Put every feature with indegree 0 into a ready set.
3. Release the smallest ready name.
4. Decrement the indegree of each feature that was waiting on it.
5. When a feature hits indegree 0, it becomes ready.

Use a min-heap so "smallest ready name" is the pop. Deduplicate edges first, or a repeated pair inflates the indegree and the node never becomes ready.

If the order is shorter than the feature list, some nodes never reached indegree 0. Those nodes sit on a cycle. Return `None`.

### Walk `["web", "api", "db"]` with `(db, api)` and `(db, web)`

- Indegree: `db` is 0, `api` is 1, `web` is 1.
- Release `db`.
- `api` and `web` are now ready. The heap yields `api`, then `web`.

Result: `["db", "api", "web"]`.

With no edges, the heap yields names in sorted order. `["b", "a"]` becomes `["a", "b"]`.

### Cost

- Time: O((n + e) log n). Each node and edge is handled once, and each heap operation costs O(log n).
- Memory: O(n + e) for the graph, the indegree map, and the heap.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Any valid order, not the smallest. Use a queue. The log factor goes away.
- Return all valid orders. Still Kahn, but branch on every ready node. The output can be exponential. Say that before you generate it.
- Shortest sequence of releases when each release has a duration. That is no longer a plain topological sort. It becomes a schedule on the same graph.

## Close the interview

"I ship a feature when nothing it depends on is still waiting. I keep the ready names in a min-heap so ties come out in name order. If I cannot ship every feature, the remainder is a cycle."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
