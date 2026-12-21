# Walkthrough: Merge lanes

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: one sorted list from every sorted lane. Empty lanes add nothing.

### Gotchas

- Preferring the left lane on a tie is allowed, but dropping the other equal value is not. Both 1s must appear.
- Putting an empty lane in the heap has no head to compare.

## 2. The solutions

### Slow version

Copy every value into one list and sort it. That ignores the order already inside each lane and costs an extra full sort.

### Insight

Only the current head of each lane can be next. Keep those heads in a min-heap, tagged with the lane and the index. Pop the smallest, append it, and push the following value from that lane when one remains.

### Walk `[[1, 4, 5], [1, 3, 4], [2, 6]]`

- Heads: 1 from lane 0, 1 from lane 1, 2 from lane 2.
- Pop 1, push 4. Pop 1, push 3. Pop 2, push 6.
- Continue until the heap is empty: `[1, 1, 2, 3, 4, 4, 5, 6]`.

### Cost

Each value is pushed and popped once. The heap stays proportional to the number of lanes.

## 3. The code

```python
import heapq

def merge_lanes(lanes: list[list[int]]) -> list[int]:
    heap: list[tuple[int, int, int]] = []
    for lane_index, lane in enumerate(lanes):
        if lane:
            heapq.heappush(heap, (lane[0], lane_index, 0))
    merged: list[int] = []
    while heap:
        value, lane_index, index = heapq.heappop(heap)
        merged.append(value)
        nxt = index + 1
        if nxt < len(lanes[lane_index]):
            heapq.heappush(heap, (lanes[lane_index][nxt], lane_index, nxt))
    return merged
```

## Follow-ups

What changes if a tie must prefer the lane with the smaller index?

How do you merge the lanes when they arrive as linked nodes instead of lists?
