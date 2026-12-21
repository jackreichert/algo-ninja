# Walkthrough: Split load

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum possible largest piece sum, with contiguous pieces.

### Gotchas

- Returning the pieces instead of the largest sum fails the contract.
- Splitting into equal counts of weights can miss a cheaper uneven cut, such as 6 rather than 7 on `[1, 2, 3, 4]`.

## 2. The solutions

### Slow version

Try every way to place `parts - 1` cuts and keep the minimum of the largest piece. The number of cut placements grows fast.

### Insight

If a limit can be packed into `parts` pieces, every larger limit can too. Binary search the limit from the heaviest weight to the total sum. The pack is a single left-to-right count of overflows.

### Walk `[7, 2, 5, 10, 8]`, two parts

- The search window starts at 10 and 32.
- 18 fits: `7+2+5`, then `10+8`.
- 17 does not fit. `10+8` is 18, so the second piece overflows and a third piece starts.
- The smallest fit is 18.

### Cost

Logarithmic in the total sum, and each check is linear in the number of weights.

## 3. The code

```python
def split_load(weights: list[int], parts: int) -> int:
    def fits(limit: int) -> bool:
        used = 1
        running = 0
        for weight in weights:
            if running + weight > limit:
                used += 1
                running = 0
            running += weight
        return used <= parts

    lo = max(weights)
    hi = sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if fits(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

## Follow-ups

What do you return if the caller wants the cuts, not only the limit?

How does the pack change if a piece may also be reversed?
