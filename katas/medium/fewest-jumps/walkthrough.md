# Walkthrough: Fewest jumps

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the fewest forward leaps that land on the last index.

### Gotchas

- Returning `len(jumps) - 1` counts steps of size 1. A long leap covers those steps for free.
- Incrementing the count on every index spends leaps you never needed. Increment when the current window ends.

## 2. The solutions

### Slow version

Breadth-first search from index 0, where each leap is an edge to the indexes it can reach. The first time you see the end, the depth is the answer. That is correct and heavier than one pass.

### Insight

Keep the end of the leap you are currently spending, and the farthest index visible inside it. When the scan reaches that end, you must spend another leap, and the new end is the farthest index you saw.

### Walk `[2, 3, 1, 1, 4]`

- Index 0 forces the first leap and opens a window through index 2.
- Index 1 sees the end. Index 2 closes the window and spends the second leap.

### Cost

One pass, constant extra memory.

## 3. The code

```python
def fewest_jumps(jumps: list[int]) -> int:
    # Count a leap only when the current window is exhausted.
    length = len(jumps)
    if length <= 1:
        return 0
    leaps = 0
    window_end = 0
    farthest = 0
    for index in range(length - 1):
        reach = index + jumps[index]
        if reach > farthest:
            farthest = reach
        if index == window_end:
            leaps += 1
            window_end = farthest
    return leaps
```

## Follow-ups

What do you return if the last index might be unreachable, which jump reach already answers?

How would you also report one list of indexes where the leaps land?
