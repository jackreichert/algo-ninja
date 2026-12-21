# Walkthrough: Sorted pair

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the pair with the smallest left index, and the largest right index for that left.

### Gotchas

- Returning the first match you see while scanning from the left with a nested loop can pick `[0, 2]` before `[0, 3]`.
- An empty list and a one-element list have no pair. The answer is `None`, not an empty list.
- Sorting again does not change a sorted list, and it spends time the bound does not allow.

## 2. The solutions

### Slow version

For each left index, scan every later index and remember the best pair. That is correct and quadratic.

### Insight

The ends of a sorted list are the extreme unused values. A sum that is too small cannot be fixed by a smaller right value, so the left index moves. A sum that is too large cannot be fixed by a larger left value, so the right index moves. The first hit has the smallest possible left index, and the right index has not moved past any larger partner for that left index.

### Walk `[1, 2, 3, 3]`, target 4

- Left is 1, right is 3, sum is 4. Stop. Indices `[0, 3]`.

### Cost

One pass, constant extra memory.

## 3. The code

```python
def sorted_pair(values: list[int], target: int) -> list[int] | None:
    # The list is already ordered, so the two ends name the pair.
    left = 0
    right = len(values) - 1
    while left < right:
        total = values[left] + values[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1
        else:
            right -= 1
    return None
```

## Follow-ups

What changes if the caller wants every pair, still without duplicates?

What do you return if three values must add to the target and the list is sorted? Three sum, kata 23, is that question on an unsorted list.
