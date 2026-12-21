# Walkthrough: Wiggle sort

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: one specific weave, which happens to wiggle.

### Gotchas

- Swapping neighbors until the inequalities hold can wiggle and still miss both listed results.
- Writing the small half without reversing it puts the largest small value next to the smallest large value, and duplicates then fail the strict `<` and `>`.

## 2. The solutions

### Slow version

Search permutations until one matches the weave. That finds the answer and does far too much work.

### Insight

Sort a copy and cut at `(n + 1) // 2`. Reverse each side so the larger small values sit next to the larger large values, not the smaller ones. Then interleave small, large, small, large.

### Walk `[1, 5, 1, 1, 6, 4]`

- Sorted: `[1, 1, 1, 4, 5, 6]`. Cut after 3.
- Reversed halves: `[1, 1, 1]` and `[6, 5, 4]`.
- Seats: `[1, 6, 1, 5, 1, 4]`.

### Cost

Sorting dominates. The weave after that is linear, and the caller's list is copied first.

## 3. The code

```python
def wiggle_sort(values: list[int]) -> list[int]:
    # Reversed halves: small values on even seats, large values on odd seats.
    ordered = sorted(values)
    cut = (len(ordered) + 1) // 2
    small = ordered[:cut][::-1]
    large = ordered[cut:][::-1]
    out = [0] * len(ordered)
    for index, value in enumerate(small):
        out[index * 2] = value
    for index, value in enumerate(large):
        out[index * 2 + 1] = value
    return out
```

## Follow-ups

What does `wiggle_sort([1, 2, 3])` return?

Why is the cut `(n + 1) // 2` rather than `n // 2` when `n` is odd?
