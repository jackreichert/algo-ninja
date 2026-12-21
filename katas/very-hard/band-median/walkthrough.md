# Walkthrough: Band median

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the middle value of each odd-sized window, not the maximum.

### Gotchas

- Returning the window maximum copies window peaks. The first window's maximum is 3, and the median is 1.
- Deleting a value from the middle of a heap is not a normal pop. Mark it delayed until it surfaces.

## 2. The solutions

### Slow version

Sort each window and take the middle index. That is correct and pays for a sort on every slide.

### Insight

A max-heap holds the lower half, a min-heap the upper half, and the lower half is the same size or one larger. The median is the lower top. When a value leaves, increment a delay count. If it is the current top, pop until the top is alive. Rebalance after every add and remove.

### Walk `[1, 3, -1]`, then the next windows of 3

- `1, 3, -1` sorts to `-1, 1, 3`. Median 1.
- Drop 1, add `-3`. The window sorts to `-3, -1, 3`. Median `-1`.
- Continue. The recorded list is `[1, -1, -1, 3, 5, 6]`.

### Cost

Each arrival and departure is a heap update, logarithmic in `k`.

## 3. The code

```python
import heapq

def band_median(values: list[int], k: int) -> list[int]:
    low: list[int] = []
    high: list[int] = []
    delayed: dict[int, int] = {}
    low_size = 0
    high_size = 0

    def prune(heap: list[int], sign: int) -> None:
        while heap:
            value = heap[0] * sign
            if delayed.get(value, 0):
                delayed[value] -= 1
                if delayed[value] == 0:
                    del delayed[value]
                heapq.heappop(heap)
            else:
                return

    def balance() -> None:
        nonlocal low_size, high_size
        if low_size > high_size + 1:
            heapq.heappush(high, -heapq.heappop(low))
            low_size -= 1
            high_size += 1
            prune(low, -1)
        elif high_size > low_size:
            heapq.heappush(low, -heapq.heappop(high))
            high_size -= 1
            low_size += 1
            prune(high, 1)

    def add(value: int) -> None:
        nonlocal low_size, high_size
        if not low or value <= -low[0]:
            heapq.heappush(low, -value)
            low_size += 1
        else:
            heapq.heappush(high, value)
            high_size += 1
        balance()

    def remove(value: int) -> None:
        nonlocal low_size, high_size
        delayed[value] = delayed.get(value, 0) + 1
        if value <= -low[0]:
            low_size -= 1
            if value == -low[0]:
                prune(low, -1)
        else:
            high_size -= 1
            if high and value == high[0]:
                prune(high, 1)
        balance()

    medians: list[int] = []
    for index, value in enumerate(values):
        add(value)
        if index >= k:
            remove(values[index - k])
        if index >= k - 1:
            medians.append(-low[0])
    return medians
```

## Follow-ups

What would you return if `k` were even and the median were the average of two middle values?

How is running median, kata 64, simpler when values never leave?
