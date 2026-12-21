# Walkthrough: Product run

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the maximum product of one contiguous slice.

### Gotchas

- Treating this like a maximum sum drops a negative that should have been kept for a later flip.
- Skipping zeros loses the answer when every other product is negative.

## 2. The solutions

### Slow version

Multiply every slice and keep the largest product. That is correct and quadratic.

### Insight

For the slice ending at this value, the extreme products are the value alone, the previous high times the value, or the previous low times the value. Store both extremes. The answer is the largest high along the way.

### Walk `[2, 3, -2, 4]`

- Start at `2`. Then `3` raises the high to `6`.
- `-2` flips that high down. The best so far stays `6`.
- `4` cannot climb back above `6`.

### Cost

One pass and a constant amount of extra memory.

## 3. The code

```python
def product_run(values: list[int]) -> int:
    # The low product is kept because the next negative can flip it.
    best = low = high = values[0]
    for value in values[1:]:
        choices = (value, high * value, low * value)
        high = max(choices)
        low = min(choices)
        best = max(best, high)
    return best
```

## Follow-ups

What does `[-2, 3, -4]` return, and which slice wins?

Where would you reset if you only wanted a product that stays positive?
