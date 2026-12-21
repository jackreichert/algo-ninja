# Walkthrough: Fit block

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the longest nest where both width and height are strictly increasing. No rotation.

### Gotchas

- Allowing equal width or equal height builds a chain the contract rejects. `[1, 1]` inside `[1, 1]` is not a fit.
- Sorting ties by height ascending lets two envelopes of the same width look like a rising sequence. Descending ties are what make the strict run correct.

## 2. The solutions

### Slow version

Try every subset, sort it, and test adjacent fits. That is exponential.

### Insight

Order by increasing width, and by decreasing height on a tie. Then scan heights with the patience piles of a strict increasing subsequence. A height that is not strictly larger replaces a pile top instead of starting a longer chain, which is why equal heights and the reversed equal widths stay at length 1.

### Walk the sample

- Sorted: `[2, 3], [5, 4], [6, 7], [6, 4]`.
- Heights `3, 4, 7` each extend the run. Length 3.
- The final `4` replaces a pile instead of extending past `7`.

### Cost

Sorting plus a binary search per envelope. `n log n` time, and linear extra memory.

## 3. The code

```python
def fit_block(envelopes: list[list[int]]) -> int:
    ordered = sorted(envelopes, key=lambda item: (item[0], -item[1]))
    tails: list[int] = []
    for _, height in ordered:
        lo = 0
        hi = len(tails)
        while lo < hi:
            mid = (lo + hi) // 2
            if tails[mid] < height:
                lo = mid + 1
            else:
                hi = mid
        if lo == len(tails):
            tails.append(height)
        else:
            tails[lo] = height
    return len(tails)
```

## Follow-ups

What changes if rotation is allowed, so you may swap width and height before nesting?

How would you return one longest chain of envelopes, not only its length?
