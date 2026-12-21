# Walkthrough: Jump reach

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether the last index can be reached by forward leaps.

### Gotchas

- An empty list is false. A one-cell list is true. Those are different.
- A zero does not fail the search by itself. It fails only when you are forced to stand there with no earlier leap that clears it.

## 2. The solutions

### Slow version

Search from index 0, trying every leap length, with a seen set. That is correct and it stores a queue the window does not need.

### Insight

Keep `farthest`. At index `i`, if `i` is greater than `farthest`, return false. Otherwise extend `farthest` to `i + jumps[i]`. When `farthest` covers the last index, return true.

### Walk `[3, 2, 1, 0, 4]`

- Index 0 reaches 3.
- Indexes 1, 2, and 3 are inside that reach and none of them reaches 4.
- Index 4 is outside. False.

### Cost

One pass, constant extra memory.

## 3. The code

```python
def jump_reach(jumps: list[int]) -> bool:
    # Carry the farthest index you can stand on. Past that, the end is gone.
    if not jumps:
        return False
    farthest = 0
    last = len(jumps) - 1
    for index, leap in enumerate(jumps):
        if index > farthest:
            return False
        reach = index + leap
        if reach > farthest:
            farthest = reach
        if farthest >= last:
            return True
    return True
```

## Follow-ups

What do you return if leaps may point backward, which this kata does not allow?

How would you count the number of indexes that can reach the end, not only whether the start can?
