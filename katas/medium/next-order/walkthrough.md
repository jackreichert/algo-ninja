# Walkthrough: Next order

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the next lexicographic permutation, or the sorted list when this one is last.

### Gotchas

- Sorting a copy always returns the first permutation, which is only right for a fully descending list.
- Swapping two equal values does not move forward. The value that replaces the pivot has to be strictly larger.

## 2. The solutions

### Slow version

Build every distinct permutation, sort them, and take the one after this list. That is correct and factorial.

### Insight

The longest descending suffix is already as large as it can be. The pivot is the value just before that suffix. Swap it with the smallest suffix value that is still larger, which is the rightmost value greater than the pivot. The suffix is still descending, so reversing it makes the smallest tail.

### Walk `[1, 1, 5]`

- From the right, `1 < 5`, so the pivot is the second value.
- The rightmost larger value is `5`. Swap them to get `[1, 5, 1]`.
- The suffix after the pivot has one value, so the reverse changes nothing.

### Cost

One pass to find the pivot, one pass to reverse. Linear time, and the result is a new list.

## 3. The code

```python
def next_order(values: list[int]) -> list[int]:
    # The pivot is the last ascent. The suffix after it is reversed.
    nums = list(values)
    index = len(nums) - 2
    while index >= 0 and nums[index] >= nums[index + 1]:
        index -= 1
    if index >= 0:
        later = len(nums) - 1
        while nums[later] <= nums[index]:
            later -= 1
        nums[index], nums[later] = nums[later], nums[index]
    left, right = index + 1, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums
```

## Follow-ups

What do you change to return the previous permutation instead of the next one?

How many times can you call this before a list of `n` distinct values repeats?
