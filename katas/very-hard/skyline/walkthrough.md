# Walkthrough: Skyline

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the upper outline as key points, with the height dropping at each right edge.

### Gotchas

- Recording a point before every start and end at that `x` is applied draws a dip that is not really there.
- Keeping a height in the max after its building ended reports a tall building that has already stopped.

## 2. The solutions

### Slow version

Collect every distinct `x`, and for each one scan every building that covers it. Emit a point when the max height changes. That is correct and quadratic.

### Insight

Sort start and end events. A counter plus a max-heap stores the active heights. Ends are lazy: a heap top that the counter has already dropped to zero is discarded. Process the whole group of events at one `x`, then read the heap top. Append the point only when that height differs from the previous point.

### Walk the sample's middle

- At `7`, remove height `15`. The heap still has `12` and `10`. The point is `[7, 12]`.
- At `9`, remove `10`. The max is still `12`, so no point.
- At `12`, remove `12`. The max is `0`, so the point is `[12, 0]`.

### Cost

Sorting the events dominates. Each building pushes and pops a height a constant number of times, so the extra log factor stays on the heap.

## 3. The code

```python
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
```

## Follow-ups

What does a single building `[1, 4, 3]` return?

Two buildings of equal height meet at an endpoint, `[0, 2, 3]` and `[2, 5, 3]`. Why is there no point at `x = 2`?
