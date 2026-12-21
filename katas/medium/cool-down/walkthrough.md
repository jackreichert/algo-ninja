# Walkthrough: Cool down

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the best profit from as many trades as you want, with one idle day after each sale.

### Gotchas

- Treating the day after a sale as a legal buy day turns the sample into 4.
- Returning a negative number, or the last price, forgets that doing nothing is allowed and earns 0.

## 2. The solutions

### Slow version

Try every pair of buy and sell days, with a gap after each sale, and recurse on the suffix. That is correct and it repeats the same suffixes.

### Insight

`hold` is the best profit while holding. It stays, or it buys from the free state. `sold` is yesterday's hold plus today's price. `rest` is the better of staying free and accepting yesterday's sale. Tomorrow's buy sees `rest`, not `sold`.

### Walk `[1, 2, 3, 0, 2]`

- After 2, a sale has profit 1.
- After 3, that sale is now free to use, and the profit is 2 if you sell at 3 instead.
- Buying at 0 from the free state, then selling at 2, reaches 3.

### Cost

One pass and three running numbers.

## 3. The code

```python
def cool_down(prices: list[int]) -> int:
    # After a sale, the next day can rest but cannot buy.
    if not prices:
        return 0
    hold = -prices[0]
    sold = 0
    rest = 0
    for price in prices[1:]:
        prev_hold, prev_sold, prev_rest = hold, sold, rest
        hold = max(prev_hold, prev_rest - price)
        sold = prev_hold + price
        rest = max(prev_rest, prev_sold)
    return sold if sold > rest else rest
```

## Follow-ups

What changes if the cool-down is two days instead of one?

How would you return the list of buy and sell days for one best plan?
