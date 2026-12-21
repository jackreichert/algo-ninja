# Walkthrough: Consecutive run

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the longest streak of consecutive distinct values.

### Gotchas

- Counting duplicate copies makes `[1, 1, 1]` look longer than the run of values.
- Starting a walk at every value redoes the same streak. The missing predecessor is what makes a start.

## 2. The solutions

### Slow version

Sort a copy and scan once, skipping duplicates. That finds the answer in `n log n` time.

### Insight

Put the values in a set. A run has one left edge: the value whose predecessor is absent. From each left edge, count forward while the next integer is in the set. Each value is visited at most twice, once in the set build and once in a walk.

### Walk `[100, 4, 200, 1, 3, 2]`

- `4` is not a start, because `3` is present. `2` and `3` are not starts either.
- `1` is a start. The walk reaches `4` and stops. Length 4.
- `100` and `200` are starts of length 1. The best length stays 4.

### Cost

Linear time in the length of the list, and extra memory for the set.

## 3. The code

```python
def consecutive_run(values: list[int]) -> int:
    # A run starts only where the previous integer is missing.
    present = set(values)
    best = 0
    for value in present:
        if value - 1 in present:
            continue
        length = 1
        while value + length in present:
            length += 1
        best = max(best, length)
    return best
```

## Follow-ups

What does the length become if the list is `[5, 4, 3, 2]`?

How would you return the starting value of that run as well as the length?
