# Walkthrough: Twin median

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the median of two sorted lists, averaging the two middle values when the count is even.

### Gotchas

- Averaging on an odd count invents a value that is not in the combined list.
- An empty side is legal. Indexing it without a bound check looks past the end.

## 2. The solutions

### Slow version

Merge the two sorted lists and read the middle, or the average of the two middle cells. That is correct and linear.

### Insight

Search `i`, the count taken from the shorter list. The lower half needs `(n + m + 1) // 2` values, so the longer list contributes the rest. Let the edges beside the cut be the last taken value and the first leftover value on each list, using infinities when a side of the cut is empty. If the left edges are both at most the opposite right edges, the cut is the middle. Otherwise move `i`.

### Walk `[1, 2]` and `[3, 4]`

- Taking one from the first list leaves left edges `1` and `3`. `3` is already greater than the next first-list value `2`, so take more from the first list.
- Taking both leaves left edge `2` and right edge `3`. The average is `2.5`.

### Cost

Logarithmic in the shorter length. The lists are not copied or merged.

## 3. The code

```python
def twin_median(left: list[int], right: list[int]) -> int | float:
    # The cut is valid when each left edge is at most the other right edge.
    if len(left) > len(right):
        left, right = right, left
    short, long = len(left), len(right)
    half = (short + long + 1) // 2
    lo, hi = 0, short
    while lo <= hi:
        take = (lo + hi) // 2
        other = half - take
        left_lo = left[take - 1] if take else float("-inf")
        left_hi = left[take] if take < short else float("inf")
        right_lo = right[other - 1] if other else float("-inf")
        right_hi = right[other] if other < long else float("inf")
        if left_lo <= right_hi and right_lo <= left_hi:
            if (short + long) % 2:
                return max(left_lo, right_lo)
            med = (max(left_lo, right_lo) + min(left_hi, right_hi)) / 2
            if med == int(med):
                return int(med)
            return med
        if left_lo > right_hi:
            hi = take - 1
        else:
            lo = take + 1
    raise ValueError("no median")
```

## Follow-ups

What does `twin_median([1, 2], [1, 2])` return?

How would you return the `k`th smallest of the two lists with the same cut?
