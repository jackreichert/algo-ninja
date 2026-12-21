# Walkthrough: Square sums

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the fewest perfect squares, with repetition allowed, that add up to `n`.

### Gotchas

- Always subtracting the largest square makes 12 cost 4. The contract wants 3.
- Zero is 0 squares. It is not 1, and it is not a loop of adding zero.

## 2. The solutions

### Slow version

Recurse on the remainder, trying every square, and remember nothing. That is correct and it repeats the same remainders.

### Insight

`best[t]` is the fewest squares that sum to `t`. It starts as `t` ones. Every square `s` that fits offers `best[t - s] + 1`. Keep the minimum. Fill totals from small to large so the remainder is already known.

### Walk 12

- 4 reuses the answer for 8.
- Three 4s beat a 9 plus three 1s.
- The cell is 3.

### Cost

`n` times the square root of `n`. One row.

## 3. The code

```python
def square_sums(n: int) -> int:
    # Each total remembers the fewest squares that build it, not the greedy largest.
    if n == 0:
        return 0
    best = [0] * (n + 1)
    for total in range(1, n + 1):
        best[total] = total
        root = 1
        while root * root <= total:
            take = best[total - root * root] + 1
            if take < best[total]:
                best[total] = take
            root += 1
    return best[n]
```

## Follow-ups

What changes if a square may be used only once?

How would you return one list of squares, not only the count?
