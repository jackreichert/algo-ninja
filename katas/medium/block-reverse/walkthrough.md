# Walkthrough: Block reverse

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: a new list, full blocks reversed, a short tail unchanged.

### Gotchas

- Reversing the leftover tail, as a whole-list reverse would, fails `[1, 2, 3, 4, 5]` with `k` 3.
- Accepting `k` of 0 loops forever or returns nothing. That input must raise.

## 2. The solutions

### Slow version

Copy the list and reverse every slice `[start, start + k)` when the slice is full. A short end is copied as-is. That is already linear. The slow mistake is reversing the tail too.

### Insight

The block length is the only decision. A full block is written from its last value back to its first. A short block is written from left to right. Build a new list so the caller keeps the original order.

### Walk `[1, 2, 3, 4, 5]`, `k` 3

- The first three values flip to `3, 2, 1`.
- Two values remain, which is shorter than 3, so write `4, 5`.
- The result is `[3, 2, 1, 4, 5]`.

### Cost

One pass and a new list the size of the input.

## 3. The code

```python
def block_reverse(values: list[int], k: int) -> list[int]:
    if k < 1:
        raise ValueError("k must be at least 1")
    reversed_values: list[int] = []
    for start in range(0, len(values), k):
        block = values[start : start + k]
        if len(block) == k:
            reversed_values.extend(reversed(block))
        else:
            reversed_values.extend(block)
    return reversed_values
```

## Follow-ups

What do you return when `k` is 1?

How would the same rule look if the values were nodes with a next link instead of a list?
