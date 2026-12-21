# Walkthrough: Calendar book

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: a boolean for each request, accepted only against slots already kept.

### Gotchas

- Treating a shared endpoint as free double-books time `20`.
- Keeping a rejected slot makes it block a later request that would have fit.

## 2. The solutions

### Slow version

For each request, scan the accepted list and test closed overlap. Append the boolean, and append the slot only on true. That is the contract.

### Insight

Closed intervals `[a, b]` and `[c, d]` are disjoint exactly when `b < c` or `d < a`. Every other arrangement shares a time, including `b == c`. Rejected slots are omitted from the scan.

### Walk `[[10, 20], [15, 25], [20, 30]]`

- Nothing is booked, so `[10, 20]` is true.
- `[15, 25]` meets `[10, 20]`, so it is false and not stored.
- `[20, 30]` meets `[10, 20]` at `20`, so it is false.

### Cost

Each request scans the accepted slots. With `n` requests that is quadratic, which fits the bound.

## 3. The code

```python
def calendar_book(slots: list[list[int]]) -> list[bool]:
    # Only accepted slots occupy time. A shared endpoint conflicts.
    accepted = []
    result = []
    for start, end in slots:
        ok = all(end < booked_start or start > booked_end for booked_start, booked_end in accepted)
        result.append(ok)
        if ok:
            accepted.append((start, end))
    return result
```

## Follow-ups

What does `calendar_book([[1, 5], [10, 12], [4, 4]])` return?

How would you answer faster if thousands of accepted slots had to be searched by start time?
