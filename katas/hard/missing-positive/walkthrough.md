# Walkthrough: Missing positive

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the smallest positive integer that does not appear.

### Gotchas

- Treating zero or a negative as a filled seat shifts every later answer.
- Returning `max + 1` misses the hole when `1` itself is absent, and it is wrong on an empty list.

## 2. The solutions

### Slow version

Put the numbers in a set, then test `1`, `2`, `3`, and so on until one is missing. That is linear in the length plus the answer, and the answer is at most `n + 1`.

### Insight

Any positive larger than `n` cannot be the smallest hole, and it cannot fill a seat inside `1 .. n`. On a copy, swap each value `k` into index `k - 1` while `k` is inside `1 .. n` and that seat holds something else. Then scan for the first index `i` whose value is not `i + 1`.

### Walk `[3, 4, -1, 1]`

- `3` swaps toward index 2, and the chain seats `1` at index 0.
- `4` seats itself at the last index. `-1` stays out.
- Index 1 does not hold `2`. The answer is `2`.

### Cost

Each value is swapped into its seat at most once. Linear time on a copy, and the caller's list stays put.

## 3. The code

```python
def missing_positive(values: list[int]) -> int:
    # Seat k belongs at index k - 1. The first empty seat is the answer.
    nums = list(values)
    length = len(nums)
    for index in range(length):
        while 1 <= nums[index] <= length and nums[nums[index] - 1] != nums[index]:
            seat = nums[index] - 1
            nums[index], nums[seat] = nums[seat], nums[index]
    for index, value in enumerate(nums):
        if value != index + 1:
            return index + 1
    return length + 1
```

## Follow-ups

What do you return if the list is exactly `[1, 2, ..., n]`?

How would a constant-memory answer change the promise about leaving `values` unchanged?
