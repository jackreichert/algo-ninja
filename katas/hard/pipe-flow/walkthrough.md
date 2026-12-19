# Walkthrough: Pipe flow

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The maximum water from source to sink. Pipes are directed and have a capacity. Parallel pipes add. Source and sink being the same town moves nothing.

### Gotchas

- Pushing along a path and forgetting the reverse pipe. A later path may need to undo the first push.
- Stopping at the first path. The answer is the sum of every push.
- Treating two pipes between the same towns as a conflict. Their amounts add.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Guess a flow on every pipe and check conservation at each town. The number of guesses is the product of the capacities.

### Insight

A path in the residual web is a legal push. The reverse pipe records water you are willing to reroute. Breadth-first search keeps each path short, so the number of pushes stays bounded.

### Walk

Pipes `0-1` of 5, `0-2` of 3, `1-3` of 4, and `2-3` of 2. The first short path is `0-1-3` and pushes 4. The next is `0-2-3` and pushes 2. The total is 6. `1-3` is full, so the leftover room on `0-1` cannot move.

### Cost

- Time: O(towns * pipes * pushes). Each push is one breadth-first search, and the short-path rule bounds the pushes.
- Memory: O(towns^2) for the residual table in this sheet. A list of pipes is the same idea.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Return the flow on each original pipe, not only the total.
- The question becomes a set cover, or a tour that visits every town. Those do not have this push. Read [When to stop](../../../lessons/when-to-stop.md).

## Close the interview

"I push the bottleneck along a shortest residual path and add a reverse pipe for that water. I stop when the sink is no longer reachable."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
