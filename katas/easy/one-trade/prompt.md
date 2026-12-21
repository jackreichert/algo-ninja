# One trade

`prices` is a sequence of offers, one per day. Buy on one day and sell on a later day. Return the maximum profit. Best stretch, kata 07, is a plain subarray sum. This profit is a later price minus an earlier price.
You may not sell before you buy. No profitable trade returns 0, including an empty list and a list that only falls. One price has no later day, so it returns 0.

## Contract

```python
def one_trade(prices: list[int]) -> int:
```

```javascript
export function oneTrade(prices) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
one_trade([7, 1, 5, 3, 6, 4]) == 5
one_trade([7, 6, 4, 3, 1]) == 0
one_trade([]) == 0
```

Buy at 1 and sell at 6. That profit is 5. The 7 at the start is higher, and selling it would require a day before the list. A strictly falling list never has a later price above an earlier one, so the profit is 0 rather than a negative number.

## Constraints

- Up to `100_000` prices.
- One pass is the aim. You buy once and sell once.
- Return 0 when no trade profits. Do not change `prices`.

## In the interview

Best stretch may add a negative value that sits between two positives. Why is the profit here never a later low minus an earlier high?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 135
```
