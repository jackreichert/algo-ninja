# Walkthrough: Shared slots

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the closed overlaps of two sorted disjoint lists.

### Gotchas

- Treating a shared endpoint as a gap drops `[2, 2]` when the intervals only touch.
- Advancing both pointers after every overlap skips a later interval that still meets the one that ends later.

## 2. The solutions

### Slow version

Compare every interval on the left with every interval on the right and keep the real overlaps. Then sort them. That is correct and quadratic.

### Insight

A pointer on each sorted list is enough. The overlap starts at the max of the starts and ends at the min of the ends. Keep it when the start is less than or equal to the end. Move the pointer on the interval that ends sooner, because that one cannot overlap anything further right.

### Walk the sample

- `[1, 3]` with `[2, 6]` yields `[2, 3]`. The left end is earlier, so move left.
- `[5, 9]` with `[2, 6]` yields `[5, 6]`. The right end is earlier, so move right.
- `[5, 9]` with `[8, 10]` yields `[8, 9]`.

### Cost

One pass over the two lists, and the result holds only the intersections.

## 3. The code

```python
def shared_slots(left: list[list[int]], right: list[list[int]]) -> list[list[int]]:
    # Closed overlap: a shared endpoint is a one-point intersection.
    i = 0
    j = 0
    out = []
    while i < len(left) and j < len(right):
        start = max(left[i][0], right[j][0])
        end = min(left[i][1], right[j][1])
        if start <= end:
            out.append([start, end])
        if left[i][1] < right[j][1]:
            i += 1
        elif right[j][1] < left[i][1]:
            j += 1
        else:
            i += 1
            j += 1
    return out
```

## Follow-ups

What does `shared_slots([[1, 2]], [[2, 3]])` return?

What would you change if the intervals inside one list were allowed to overlap?
