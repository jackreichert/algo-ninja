# Walkthrough: One trade

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the best profit from one earlier buy and one later sell. No trade is 0.

### Gotchas

- Subtracting the minimum from the maximum ignores order. A minimum at the end cannot be the buy for an earlier maximum.
- Returning a negative profit on a falling list violates the contract. Decline the trade and return 0.

## 2. The solutions

### Slow version

Try every pair of days with the buy before the sell and keep the best difference. That is correct and quadratic.

### Insight

Scan once. The best sell today is today minus the cheapest price already seen. Update the cheapest price after you consider the profit, so you do not sell on the buy day.

### Walk `[7, 1, 5, 3, 6, 4]`

- The low moves from 7 to 1.
- `5 - 1` is 4. `6 - 1` is 5. The best is 5.

### Cost

One pass, constant extra memory.

## 3. The code

```python
def one_trade(prices: list[int]) -> int:
    # The cheapest earlier day is the only buy that can beat the best profit.
    if not prices:
        return 0
    best = 0
    low = prices[0]
    for price in prices[1:]:
        gain = price - low
        if gain > best:
            best = gain
        if price < low:
            low = price
    return best
```

## Follow-ups

What changes if you may complete as many buy and sell pairs as you want, as long as you sell before you buy again?

How would you return the two days as well as the profit?
