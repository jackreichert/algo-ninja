# Walkthrough: Gas loop

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the unique clockwise start that completes one loop, or `-1`.

### Gotchas

- Returning 0 whenever the total fuel is enough ignores a tank that goes negative in the middle. The first sample totals zero and still cannot start at 0.
- Treating an empty arrival as failure rejects a leg that costs exactly the fuel on hand. Empty is allowed. Negative is not.

## 2. The solutions

### Slow version

Try every start and simulate the loop. That is quadratic, and the failed stretches overlap.

### Insight

One pass remembers total surplus and the current tank. A negative tank condemns the open stretch and moves the start forward. If the total surplus is negative, return `-1`. Otherwise the last start is the unique answer.

### Walk the first sample

- Indexes 0, 1, and 2 each drive the tank negative. The start moves to 3.
- Indexes 3 and 4 add `3` and `3`. The tank stays nonnegative.
- The total is 0, so index 3 completes the loop.

### Cost

One pass over the stations, and a constant amount of extra memory.

## 3. The code

```python
def gas_loop(gas: list[int], cost: list[int]) -> int:
    total = 0
    tank = 0
    start = 0
    for index, (fuel, spend) in enumerate(zip(gas, cost)):
        delta = fuel - spend
        total += delta
        tank += delta
        if tank < 0:
            start = index + 1
            tank = 0
    if total < 0:
        return -1
    return start
```

## Follow-ups

What would you return if several starts worked, and the caller wanted the smallest index?

How does the answer change if the road is a line instead of a circle, so you do not wrap?
