# Walkthrough: House circle

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the best sum on a circle, with no two chosen houses adjacent, including the two ends.

### Gotchas

- Running the line recurrence on the whole list takes both ends of `[2, 3, 2]` and returns 4.
- An empty list is 0. A single house is that house, not 0, and not a pair of empty lines.

## 2. The solutions

### Slow version

Try every subset that avoids adjacent indexes and also avoids taking both index 0 and the last index. That is correct and exponential.

### Insight

Solve the line on `values[:-1]` and on `values[1:]`. The line answer is the usual recurrence: best at this house is the better of skipping it or taking it plus the best two houses back. The circle answer is the larger of those two line answers.

### Walk `[2, 3, 2]`

- Without the last 2, the line picks 3.
- Without the first 2, the line picks 3.
- The circle keeps 3.

### Cost

Two linear passes, constant extra memory.

## 3. The code

```python
def house_circle(values: list[int]) -> int:
    # The two ends are neighbors, so solve the line without each end.
    if not values:
        return 0
    if len(values) == 1:
        return values[0]

    def line(houses: list[int]) -> int:
        previous = 0
        current = 0
        for house in houses:
            previous, current = current, max(current, previous + house)
        return current

    skip_last = line(values[:-1])
    skip_first = line(values[1:])
    return skip_last if skip_last > skip_first else skip_first
```

## Follow-ups

What do you change if the first and last houses are not neighbors after all, which is quiet sum?

How would you return the chosen indexes as well as the sum?
