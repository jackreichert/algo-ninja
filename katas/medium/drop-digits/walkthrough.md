# Walkthrough: Drop digits

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the smallest number, as a string, after deleting exactly `k` digits and keeping order.

### Gotchas

- Leaving the leading zeros in `"0200"` violates the contract. The numeric value is `"200"`.
- Removing from the right whenever the left side is nondecreasing is correct only after the stack pass. Doing it first misses a peak on the left.

## 2. The solutions

### Slow version

Try every subset of `k` deletions, strip zeros, and keep the smallest string. That is exponential in the length.

### Insight

Scan left to right. Pop the stack while its top is greater than the new digit and removals remain. Push the new digit. If removals remain, they come off the tail, because the stack is as nondecreasing as the budget allowed. Strip leading zeros.

### Walk `"1432219"`, remove 3

- Push `1`, then `4`.
- `3` pops `4`. `2` pops `3`. `1` pops `2`. The budget is spent.
- Push the rest: `"1219"`.

### Cost

Each digit is pushed once and popped once. Linear in the length of the string.

## 3. The code

```python
def drop_digits(digits: str, k: int) -> str:
    kept: list[str] = []
    for mark in digits:
        while k and kept and kept[-1] > mark:
            kept.pop()
            k -= 1
        kept.append(mark)
    if k:
        kept = kept[:-k]
    trimmed = "".join(kept).lstrip("0")
    return trimmed if trimmed else "0"
```

## Follow-ups

What changes if you wanted the largest number instead of the smallest?

How would you remove `k` digits from a number that may include a leading minus?
