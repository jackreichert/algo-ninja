# Walkthrough: Meeting free

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether the closed intervals are pairwise disjoint.

### Gotchas

- Checking the list in arrival order misses a later interval that overlaps an earlier one only after a sort.
- Treating a shared endpoint as a gap marks a conflict-free schedule that still double-books one time.

## 2. The solutions

### Slow version

Compare every pair for a closed overlap. That is correct and quadratic.

### Insight

Sort by start. If any interval starts at or before the previous end, those two conflict. If every neighbor is strict, a non-neighbor starts even later, so it cannot reach back past the previous end either.

### Walk `[[7, 10], [2, 4]]`

- Sort to `[2, 4]`, `[7, 10]`.
- `7 > 4`, so the walk finishes and returns true.

### Cost

Sorting dominates. The conflict scan is linear on the copy.

## 3. The code

```python
def meeting_free(intervals: list[list[int]]) -> bool:
    # Sorted by start, a shared endpoint is start <= previous end.
    ordered = sorted(intervals)
    previous = None
    for start, end in ordered:
        if previous is not None and start <= previous:
            return False
        previous = end
    return True
```

## Follow-ups

What does `meeting_free([[1, 5], [6, 6], [5, 5]])` return?

Thin schedule returns a count. What is that count on a list this function accepts?
