# Walkthrough: Two deals

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the best profit from at most two non-overlapping trades.

### Gotchas

- Allowing the second buy before the first sale counts one share twice.
- Returning the best single day-to-day jump misses a later second trade, and returning a negative number is worse than doing nothing.

## 2. The solutions

### Slow version

Try every first sell day and every later second trade. That is cubic and correct.

### Insight

`buy1` is the cheapest first share, stored as a negative cost. `sell1` is the best profit after one sale. `buy2` is `sell1` minus a later price. `sell2` adds a later price to `buy2`. Each day updates them in that order, so the second trade sees the first trade from earlier prices only.

### Walk `[3, 3, 5, 0, 0, 3, 1, 4]`

- By the first `3` after the zeros, `sell1` is `3`.
- Buying at `1` sets `buy2` to `2`.
- Selling at `4` sets `sell2` to `6`.

### Cost

One pass and four numbers of extra memory.

## 3. The code

```python
def two_deals(prices: list[int]) -> int:
    # The second buy spends profit from a sale that already happened.
    buy1 = buy2 = float("-inf")
    sell1 = sell2 = 0
    for price in prices:
        buy1 = max(buy1, -price)
        sell1 = max(sell1, buy1 + price)
        buy2 = max(buy2, sell1 - price)
        sell2 = max(sell2, buy2 + price)
    return sell2
```

## Follow-ups

What do you return for a list of one price?

How would you store the four states if the limit were `k` deals instead of two?
