# Walkthrough: Egg trials

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum number of drops that suffices in the worst case.

### Gotchas

- Binary search assumes a broken egg can still be used. With a budget of eggs, the broken branch is more expensive than the intact branch.
- Returning the trials along a lucky path undercounts. The contract is the worst building for the best strategy.

## 2. The solutions

### Slow version

Let `need(eggs, floors)` be the answer. Try every first floor and take one plus the worse of the two branches. Memoize it. That is correct and quadratic in the floors for each egg count.

### Insight

Count floors covered instead of trials needed. With `t` trials the first drop adds one floor, the broken side can cover whatever `t - 1` trials cover with one fewer egg, and the intact side can cover whatever `t - 1` trials cover with the same eggs. Increase `t` until the cover reaches the building.

### Walk two eggs and six floors

- 1 trial covers 1 floor.
- 2 trials cover `1 + 2 = 3` floors.
- 3 trials cover `3 + 3 = 6` floors.
- The loop stops at 3. One egg never jumps: each trial adds exactly one floor.

### Cost

The number of trials never exceeds the floor count. Each trial updates one slot per egg, so the work is proportional to `eggs` times the answer.

## 3. The code

```python
def egg_trials(eggs: int, floors: int) -> int:
    # covered[e] is how many floors e eggs can settle in the current number of trials.
    if floors <= 0 or eggs <= 0:
        return 0
    covered = [0] * (eggs + 1)
    moves = 0
    while covered[eggs] < floors:
        moves += 1
        for count in range(eggs, 0, -1):
            nxt = covered[count] + covered[count - 1] + 1
            covered[count] = floors if nxt > floors else nxt
    return moves
```

## Follow-ups

What is the answer for two eggs and one hundred floors, and why is it near fourteen rather than fifty?

If eggs were unlimited, which familiar search would the same recurrence become?
