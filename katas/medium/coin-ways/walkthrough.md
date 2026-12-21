# Walkthrough: Coin ways

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of combinations that sum to the amount. Order is not a new way.

### Gotchas

- Counting permutations makes `1 + 2` different from `2 + 1`. The contract says those are the same way.
- Amount 0 is 1, not 0. The empty selection is a real combination.

## 2. The solutions

### Slow version

Recurse on the amount, trying every coin, and divide by something at the end to cancel order. That is easy to get wrong and it repeats the same sub-amounts.

### Insight

Let `ways[n]` be the number of combinations that make `n`. Start with `ways[0] = 1`. For one coin at a time, every amount at least that coin gains the ways of the amount with one coin removed. Later coins see the earlier combinations already stored.

### Walk `[1, 2, 5]` toward 5

- After the 1, the row is `[1, 1, 1, 1, 1, 1]`.
- After the 2, amount 5 holds 3.
- After the 5, amount 5 holds 4.

### Cost

`coins` times `amount` additions. One row of memory.

## 3. The code

```python
def coin_ways(coins: list[int], amount: int) -> int:
    # Outer coin, inner growing amount: combinations, not permutations.
    ways = [0] * (amount + 1)
    ways[0] = 1
    for coin in coins:
        for total in range(coin, amount + 1):
            ways[total] += ways[total - coin]
    return ways[amount]
```

## Follow-ups

What do you change if the caller wants the fewest coins instead of the number of ways?

What does the row hold if each coin may be used only once?
