# Walkthrough: Fee stretch

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the best profit from any number of non-overlapping trades, after one fee on each sale.

### Gotchas

- Charging the fee on the buy and again on the sale rejects trades that should have been taken.
- Returning a negative profit ignores the choice to hold cash and do nothing.

## 2. The solutions

### Slow version

Search every schedule of non-overlapping trades and subtract `fee` per sale. That is exponential.

### Insight

`cash` is the best profit with no share. `hold` is the best profit while a share is held, so it starts negative. Selling sets cash to `hold + price - fee`. Buying sets hold to `cash - price`. Take the max with the previous state so a bad day can be skipped.

### Walk `[1, 3, 2, 8, 4, 9]`, fee `2`

- After `8`, cash is `5` and the share has been sold.
- At `4`, holding becomes `1`, which is `5 - 4`.
- At `9`, cash becomes `1 + 9 - 2`, which is `8`.

### Cost

One pass and two numbers of extra memory.

## 3. The code

```python
def fee_stretch(prices: list[int], fee: int) -> int:
    # Cash has no share. Hold owns one. The fee is paid once, on the sale.
    if not prices:
        return 0
    cash = 0
    hold = -prices[0]
    for price in prices[1:]:
        cash = max(cash, hold + price - fee)
        hold = max(hold, cash - price)
    return cash
```

## Follow-ups

What does an empty price list return?

If the fee were zero, which days would you trade on a strictly rising list?
