# Walkthrough: Band sum

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of nonempty contiguous slices whose values sum to the target.

### Gotchas

- A sliding window that only grows and shrinks on positive numbers drops slices as soon as a negative appears.
- Forgetting the prefix `0` misses every slice that starts at index 0.

## 2. The solutions

### Slow version

Try every start and every end, add the slice, and count matches. That is correct and quadratic.

### Insight

Keep a running prefix and a map of prefix counts. Before you record the current prefix, look up `prefix - target`. Each earlier match is one slice ending at this index. Start the map with `0` seen once, for the empty prefix in front of the list.

### Walk `[1, 1, 1]`, target `2`

- Prefix `1` looks up `-1` and finds nothing. Record `1`.
- Prefix `2` looks up `0` and finds one. Record `2`.
- Prefix `3` looks up `1` and finds one. The total is 2.

### Cost

One pass, and extra memory proportional to the number of distinct prefixes.

## 3. The code

```python
def band_sum(values: list[int], target: int) -> int:
    # Prefixes that differ by the target bound one slice.
    seen = {0: 1}
    total = 0
    found = 0
    for value in values:
        total += value
        found += seen.get(total - target, 0)
        seen[total] = seen.get(total, 0) + 1
    return found
```

## Follow-ups

What does `[0, 0]` return when the target is `0`, and which slices are they?

How would you return the shortest slice as well as the count?
