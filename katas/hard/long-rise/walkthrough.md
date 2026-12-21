# Walkthrough: Long rise

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the length of the longest strictly increasing subsequence, in `n log n`.

### Gotchas

- A contiguous rising run is a different question. `3, 7, 101` is only length 3 and it is not the answer.
- Replacing a tail only when the new value is strictly greater lets equals extend the run. The contract is strict, so an equal tail is replaced, not extended.

## 2. The solutions

### Slow version

For each index, scan every earlier index and take one plus the best length that ends lower. That square scan is the slow row Rising run can use. It is too slow for this bound.

### Insight

The tails list stores the smallest end of every length. It stays sorted. A new value binary-searches the first tail greater than or equal to itself. Replacing that tail keeps later extensions easier. Appending means a longer subsequence exists.

### Walk `[10, 9, 2, 5, 3, 7, 101, 18]`

- After 2, 5, and 3, the tails are `[2, 3]`.
- 7 and 101 grow it to length 4.
- 18 replaces 101. The length stays 4.

### Cost

`n` binary searches. `n log n` time, linear memory. The tails list is not a subsequence you can return unchanged.

## 3. The code

```python
def long_rise(values: list[int]) -> int:
    # Patience tails: binary search keeps this at n log n, not a square scan.
    import bisect

    tails: list[int] = []
    for value in values:
        index = bisect.bisect_left(tails, value)
        if index == len(tails):
            tails.append(value)
        else:
            tails[index] = value
    return len(tails)
```

## Follow-ups

What extra bookkeeping do you need if the caller wants one subsequence, not only the length?

How does the search change if the subsequence must be strictly decreasing instead?
