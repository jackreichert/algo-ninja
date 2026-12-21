# Walkthrough: Min arrows

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum number of points that hit every closed balloon.

### Gotchas

- Treating a shared endpoint as a miss uses two arrows where one point would do.
- Sorting by start, then shooting at the start, misses a balloon that ended before that start.

## 2. The solutions

### Slow version

Try every intersection point of the endpoints and search for a smallest hitting set. That is far more work than the bound allows.

### Insight

Sort by end. The first balloon must be hit at or before its end, and shooting at the end hits the most later balloons. Skip balloons that contain that `x`. The first balloon that starts after `x` starts a new group.

### Walk `[[10, 16], [2, 8], [1, 6], [7, 12]]`

- Order by end: `[1, 6]`, `[2, 8]`, `[7, 12]`, `[10, 16]`.
- `2 <= 6`, so the second balloon rides the first arrow.
- `7 > 6`, so a second arrow is required. `10` rides that one.

### Cost

Sorting dominates. The scan after that is linear, on a copy.

## 3. The code

```python
def min_arrows(balloons: list[list[int]]) -> int:
    # Shoot at the current end. A later start past that end needs a new arrow.
    if not balloons:
        return 0
    ordered = sorted(balloons, key=lambda span: (span[1], span[0]))
    arrows = 1
    end = ordered[0][1]
    for start, stop in ordered[1:]:
        if start <= end:
            continue
        arrows += 1
        end = stop
    return arrows
```

## Follow-ups

What does `min_arrows([[1, 2], [2, 3], [3, 4]])` return?

What changes if the intervals were half-open and a shared endpoint no longer counted?
