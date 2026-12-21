# Walkthrough: Fair shares

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum shares so each child has at least one, and a strictly higher score than a neighbor means strictly more shares than that neighbor.

### Gotchas

- Treating equal ratings as a rise gives the second `2` in `[1, 2, 2]` an extra share. Equality does not force it.
- Stopping after the left-to-right pass leaves a decreasing run flat. `[3, 2, 1]` would look like `1, 1, 1` and the neighbors would be wrong.

## 2. The solutions

### Slow version

Search the assignment from the bottom up, adding a share wherever a neighbor rule fails. The two passes do that assignment directly.

### Insight

Left to right, enforce the left neighbor. Right to left, enforce the right neighbor by raising, never by lowering. A raise cannot break the left rule, because the left rule was a minimum. The sum is the answer.

### Walk `[1, 0, 2]`

- Left to right: `1`, then `1` because 0 is not higher, then `2` because 2 is higher than 0.
- Right to left: the middle is not higher than the last. The first is higher than the middle, so it rises from 1 to 2.
- Shares `2, 1, 2`. Total 5.

### Cost

Two passes, and an array of shares the length of the row.

## 3. The code

```python
def fair_shares(ratings: list[int]) -> int:
    count = len(ratings)
    if count == 0:
        return 0
    candy = [1] * count
    for index in range(1, count):
        if ratings[index] > ratings[index - 1]:
            candy[index] = candy[index - 1] + 1
    for index in range(count - 2, -1, -1):
        if ratings[index] > ratings[index + 1] and candy[index] <= candy[index + 1]:
            candy[index] = candy[index + 1] + 1
    return sum(candy)
```

## Follow-ups

What changes if a child must also beat a neighbor two seats away?

How would you return the share array, not only the total?
