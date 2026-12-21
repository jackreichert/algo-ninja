# Walkthrough: Short cover

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the shortest contiguous length whose sum is at least the target, or 0.

### Gotchas

- Returning the slice instead of its length fails the contract.
- A window that never reaches the target must return 0, not the full length.

## 2. The solutions

### Slow version

Try every start and end, compute the sum, and keep the shortest length that reaches the target. That is quadratic.

### Insight

Values are positive, so a window that is already too small stays too small if you only move its left end right. Grow the right end. Whenever the sum qualifies, shrink the left end and keep the best length.

### Walk `[2, 3, 1, 2, 4, 3]`, target 7

- The sum first reaches 8 at index 3. Length 4. Drop the leading 2.
- Index 4 adds 4. The window shrinks through `2+4` down to `4`.
- Index 5 adds 3. `4+3` has length 2. That is the best.

### Cost

One pass and constant extra memory.

## 3. The code

```python
def short_cover(values: list[int], target: int) -> int:
    best = 0
    total = 0
    left = 0
    for right, value in enumerate(values):
        total += value
        while total >= target and left <= right:
            length = right - left + 1
            if best == 0 or length < best:
                best = length
            total -= values[left]
            left += 1
    return best
```

## Follow-ups

What breaks in the shrink step if a value is allowed to be negative?

How would you return the slice itself, and which slice do you keep when two have the same length?
