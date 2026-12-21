# Walkthrough: Order pick

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the kth smallest value, counting from 1. The caller's list stays unsorted.

### Gotchas

- Counting `k` from 0 returns the first value when the caller asked for the second.
- Sorting the caller's list in place breaks the promise to leave it unchanged, even if the chosen value is right.

## 2. The solutions

### Slow version

Sort a copy and return the value at index `k - 1`. That is correct and costs a full sort.

### Insight

Copy the list. Partition a span into values below the pivot, values equal to it, and values above it. If the target index falls inside the equal span, return the pivot. Otherwise repeat on the only side that can hold the rank.

### Walk `[3, 2, 1, 5, 6, 4]`, `k` 2

- The sorted order is `1, 2, 3, 4, 5, 6`.
- Index `k - 1` is 1. The value there is 2.
- Whichever pivot the partition picks, the side that does not contain index 1 is ignored.

### Cost

Average linear in the length. A bad pivot run is quadratic, which a random or midpoint pivot avoids in practice.

## 3. The code

```python
def order_pick(values: list[int], k: int) -> int:
    nums = list(values)
    target = k - 1

    def select(lo: int, hi: int) -> int:
        if lo == hi:
            return nums[lo]
        pivot = nums[(lo + hi) // 2]
        lt = lo
        index = lo
        gt = hi
        while index <= gt:
            if nums[index] < pivot:
                nums[lt], nums[index] = nums[index], nums[lt]
                lt += 1
                index += 1
            elif nums[index] > pivot:
                nums[gt], nums[index] = nums[index], nums[gt]
                gt -= 1
            else:
                index += 1
        if target < lt:
            return select(lo, lt - 1)
        if target > gt:
            return select(gt + 1, hi)
        return nums[target]

    return select(0, len(nums) - 1)
```

## Follow-ups

What do you change to return the kth largest instead?

How do you make the worst case linear as well, not only the average?
