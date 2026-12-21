# Walkthrough: Bit counts

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: one bit count for every integer from `0` through `n`.

### Gotchas

- Returning a list of length `n` drops the count for `n` itself.
- Adding one for every number, instead of only the odd ones, claims that powers of two have many bits.

## 2. The solutions

### Slow version

For each `i`, walk its bits and count the ones. That is correct and does extra work per integer.

### Insight

`ans[i]` is `ans[i >> 1]` plus the least bit `i & 1`. Fill the table from `1` upward so the shifted index is already done.

### Walk `n = 5`

- `1` comes from `0` plus one.
- `2` and `3` come from `1`, plus zero and plus one.
- `4` and `5` come from `2`, plus zero and plus one. The list is `[0, 1, 1, 2, 1, 2]`.

### Cost

One addition per integer, and the result list is the only extra memory.

## 3. The code

```python
def bit_counts(n: int) -> list[int]:
    # Dropping the last bit leaves a count that is already stored.
    ans = [0] * (n + 1)
    for i in range(1, n + 1):
        ans[i] = ans[i >> 1] + (i & 1)
    return ans
```

## Follow-ups

What does `bit_counts(0)` return?

How would you fill the same table using `i & (i - 1)`, which clears the lowest `1` bit?
