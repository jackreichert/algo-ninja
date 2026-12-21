# Walkthrough: Sum picks

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: each unique multiset of coins that sums to the target, sorted inside and outside.

### Gotchas

- Treating a different order as a different combination duplicates `[2, 2, 3]`.
- Returning `[]` for target 0 drops the empty combination, whose sum is 0.

## 2. The solutions

### Slow version

Search every order, then sort each combination and stuff them into a set. That finds the same lists after doing more work.

### Insight

Sort the coins once. Recurse with a start index. A chosen coin can be chosen again, so the recursive call keeps the index. The next loop index is the first coin you are willing to skip. Append a copy when the remainder is 0.

### Walk target 7

- Take 2, take 2, take 3. Remainder 0. Record `[2, 2, 3]`.
- A further 2 would pass 7, so that branch ends.
- Skip to 7. Record `[7]`.
- 3 and 6 never become a complete sorted combination on their own.

### Cost

Exponential in the target when many coins repeat. Extra memory is the depth of one combination plus the answers.

## 3. The code

```python
def sum_picks(coins: list[int], target: int) -> list[list[int]]:
    ordered = sorted(coins)
    picks: list[list[int]] = []
    current: list[int] = []

    def choose(start: int, remain: int) -> None:
        if remain == 0:
            picks.append(current.copy())
            return
        for index in range(start, len(ordered)):
            coin = ordered[index]
            if coin > remain:
                break
            current.append(coin)
            choose(index, remain - coin)
            current.pop()

    choose(0, target)
    return picks
```

## Follow-ups

What changes if each coin may be used only once?

How would you count the combinations without storing them?
