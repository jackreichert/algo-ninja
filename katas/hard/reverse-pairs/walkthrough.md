# Walkthrough: Reverse pairs

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of earlier values that are strictly greater than twice a later value.

### Gotchas

- Using `>=` counts a value that is exactly twice the later one.
- Counting during the merge after the halves have been mixed loses the sorted runs the pointer needs.

## 2. The solutions

### Slow version

For each `i`, scan every later `j` and test `values[i] > 2 * values[j]`. That is the square scan the contract does not want.

### Insight

Sort a copy by merge sort. The recursive sorts return the pairs inside each half. Before the merge, both halves are sorted. For each left value, advance a right pointer while the left value is greater than twice the right value. The distance from the middle is the number of cross pairs for that left value. Then merge as usual.

### Walk `[2, 4, 3, 5, 1]`

- The cross counts and the counts inside halves add to three.
- Each of `4`, `3`, and `5` beats `2 * 1`. `2` does not, because `2 > 2` is false.

### Cost

The same `n log n` merges as a sort, plus a linear count at each level.

## 3. The code

```python
def reverse_pairs(values: list[int]) -> int:
    # Count across sorted halves, then merge them.
    arr = list(values)

    def merge(lo, mid, hi):
        merged = []
        i, j = lo, mid
        while i < mid and j < hi:
            if arr[i] <= arr[j]:
                merged.append(arr[i])
                i += 1
            else:
                merged.append(arr[j])
                j += 1
        merged.extend(arr[i:mid])
        merged.extend(arr[j:hi])
        arr[lo:hi] = merged

    def sort(lo, hi):
        if hi - lo <= 1:
            return 0
        mid = (lo + hi) // 2
        count = sort(lo, mid) + sort(mid, hi)
        right = mid
        for left in range(lo, mid):
            while right < hi and arr[left] > 2 * arr[right]:
                right += 1
            count += right - mid
        merge(lo, mid, hi)
        return count

    return sort(0, len(arr))
```

## Follow-ups

What does `reverse_pairs([4, 2])` return?

What does `reverse_pairs([5, 2])` return, and why is it different?
