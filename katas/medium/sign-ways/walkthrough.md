# Walkthrough: Sign ways

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: how many ways to sign every value so the signed sum is the target.

### Gotchas

- Leaving a value unsigned is not allowed. The 2 in `[1, 2]` cannot stand alone to make 2.
- An odd `total + target` is impossible. Do not round the half-sum.

## 2. The solutions

### Slow version

Try both signs at every index and count the leaves that hit the target. That is correct and it is two to the power of the length.

### Insight

Solve `2 * plus = total + target`. Count subsets that sum to that plus total. Fill a row from the goal downward so each value is used once.

### Walk five 1s toward 3

- The plus goal is 4.
- Each 1 adds ways to the amounts above it.
- Amount 4 ends at 5, one way for each omitted 1.

### Cost

One row whose length is the plus goal, filled once per value.

## 3. The code

```python
def sign_ways(values: list[int], target: int) -> int:
    # The plus group sums to half of total plus target. Each value is used once.
    total = sum(values)
    if abs(target) > total or (total + target) % 2:
        return 0
    goal = (total + target) // 2
    ways = [0] * (goal + 1)
    ways[0] = 1
    for value in values:
        for have in range(goal, value - 1, -1):
            ways[have] += ways[have - value]
    return ways[goal]
```

## Follow-ups

What do you return if a zero is allowed in `values` and the target is the total?

How does the row change if the caller wants the signs themselves for one solution, not the count?
