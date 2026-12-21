# Walkthrough: Four sum

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: unique value quadruplets, each sorted, the list sorted, duplicates used only as often as they appear.

### Gotchas

- Returning indexes, or every way to pick four slots, repeats `[2, 2, 2, 2]`.
- Sorting the caller's list breaks the promise to leave it unchanged. Sort a copy.

## 2. The solutions

### Slow version

Try every combination of four indexes and keep a set of sorted tuples. That is correct and proportional to the fourth power of the length.

### Insight

Sort a copy. Fix two indexes, skipping a value that equals the one just tried at that depth. The other two indexes walk inward. A sum that is too small moves the left index. A sum that is too large moves the right index. A match records the four values and steps both ends past duplicates.

### Walk `[1, 0, -1, 0, -2, 2]`, target 0

- Sorted: `[-2, -1, 0, 0, 1, 2]`.
- Fix `-2` and `-1`. The inner ends land on `1` and `2`. Record `[-2, -1, 1, 2]`.
- Fix `-2` and the first `0`. The inner ends land on the second `0` and `2`. Record `[-2, 0, 0, 2]`.
- Fix `-1` and `0`. The inner ends land on `0` and `1`. Record `[-1, 0, 0, 1]`.

### Cost

One sort, then a cubic scan. Extra memory is the output.

## 3. The code

```python
def four_sum(values: list[int], target: int) -> list[list[int]]:
    nums = sorted(values)
    found: list[list[int]] = []
    size = len(nums)
    for i in range(size):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, size):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            left = j + 1
            right = size - 1
            need = target - nums[i] - nums[j]
            while left < right:
                total = nums[left] + nums[right]
                if total == need:
                    found.append([nums[i], nums[j], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1
                    while left < right and nums[right] == nums[right + 1]:
                        right -= 1
                elif total < need:
                    left += 1
                else:
                    right -= 1
    return found
```

## Follow-ups

What changes if the caller wants the indexes of one quadruplet, not every unique value list?

How do you stop early when you only need to know whether any quadruplet exists?
