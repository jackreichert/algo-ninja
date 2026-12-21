# Walkthrough: Lower bound

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the first index whose value is at least the target, or the length when none qualify.

### Gotchas

- Returning the second 2, index 2, fails the tie. The first sufficient value wins.
- Returning `-1` for a missing target copies plain search. Past-the-end is the length.

## 2. The solutions

### Slow version

Walk from the left and return the first index whose value is at least the target. If the walk ends, return the length.

### Insight

The array is sorted, so a middle value that is too small eliminates the left half, including the middle. A middle value that is large enough might be the answer, so keep it and discard only the right. The left edge never moves past the first success.

### Walk `[1, 2, 2, 3]`, target 2

- Window is indexes `[0, 4)`. Middle index 2 holds 2, which qualifies, so the window becomes `[0, 2)`.
- Middle index 1 holds 2, which qualifies, so the window becomes `[0, 1)`.
- Middle index 0 holds 1, which is too small, so the window becomes `[1, 1)`.
- Return 1.

### Cost

Logarithmic comparisons and constant extra memory.

## 3. The code

```python
def lower_bound(values: list[int], target: int) -> int:
    lo = 0
    hi = len(values)
    while lo < hi:
        mid = (lo + hi) // 2
        if values[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
```

## Follow-ups

What do you change to return the first index whose value is strictly greater than the target?

How do you count how many times the target occurs once you can find both bounds?
