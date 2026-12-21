# Walkthrough: Rotated minimum

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum value of a rotated unique sorted list.

### Gotchas

- Returning the index of 1 instead of the value 1 fails the contract.
- Treating an unrotated list as if the minimum must sit on the right misses `[1, 2, 3]`.

## 2. The solutions

### Slow version

Scan every value and keep the smallest. That is correct and linear.

### Insight

Compare the middle with the right end. The right side is not ordered when the middle is larger than the right end, so the drop, and the minimum, is to the right of the middle. Otherwise the minimum is at the middle or further left, and the right end can be discarded.

### Walk `[3, 4, 5, 1, 2]`

- Middle 5 is greater than right end 2. Keep indexes 3 and 4.
- Middle 1 is not greater than right end 2. Keep index 3.
- Return 1.

### Cost

Logarithmic comparisons and constant extra memory.

## 3. The code

```python
def rotated_min(values: list[int]) -> int:
    lo = 0
    hi = len(values) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if values[mid] > values[hi]:
            lo = mid + 1
        else:
            hi = mid
    return values[lo]
```

## Follow-ups

What extra comparison do you add when duplicates are allowed?

How does rotated search, kata 30, use this minimum once you know where the drop is?
