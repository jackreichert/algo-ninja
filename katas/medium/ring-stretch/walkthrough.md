# Walkthrough: Ring stretch

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the strongest nonempty slice on a ring, without counting the whole list twice.

### Gotchas

- Returning 0 when every value is negative invents an empty slice. The contract wants the largest value.
- Total minus the smallest single value is wrong when the weak middle is longer than one cell, and it is also wrong when every value is positive.

## 2. The solutions

### Slow version

Try every start and every end, including the pairs that wrap, and keep the best sum. That is correct and quadratic.

### Insight

The best non-wrapping slice is an ordinary Kadane answer. A wrapping slice is the whole total with one contiguous middle removed. That middle is the minimum subarray sum. If that minimum is the entire list, every value is working against you and the wrap would be empty.

### Walk `[5, -3, 5]`

- Plain best grows to 7.
- Weakest middle is `-3`.
- Total 7 minus `-3` is 10. 10 wins.

### Cost

One pass and a handful of running totals.

## 3. The code

```python
def ring_stretch(values: list[int]) -> int:
    # A wrap is the total minus the weakest middle slice, never the whole list twice.
    total = sum(values)
    best = running = values[0]
    worst = running_low = values[0]
    for value in values[1:]:
        running = max(value, running + value)
        best = max(best, running)
        running_low = min(value, running_low + value)
        worst = min(worst, running_low)
    if worst == total:
        return best
    return max(best, total - worst)
```

## Follow-ups

What do you return if the caller wants the slice indexes as well as the sum?

How does the answer change if the ring may be empty and an empty slice is defined as 0?
