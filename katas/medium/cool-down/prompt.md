# Cool down

`prices` is one offer per day. Complete as many buy and sell pairs as you want. After a sale, skip the next day before buying again. Return the maximum profit.
You may hold a share across days. You may sell and never buy again. A single price, or an empty list, has no completed sale, so the profit is 0. Do not buy on the day after a sale.

## Contract

```python
def cool_down(prices: list[int]) -> int:
```

```javascript
export function coolDown(prices) {}
```

## Examples

```python
cool_down([1, 2, 3, 0, 2]) == 3
cool_down([1]) == 0
```

Buy at 1 and sell at 2, profit 1. The next day is 3, which you must skip. Then buy at 0 and sell at 2, profit 2. The total is 3. Selling at 3 and buying at 0 on the next day is illegal, so the no-cooldown total of 4 is not the answer.

## Constraints

- Up to a few thousand prices.
- A sale is followed by one day you cannot buy. Holding is free.
- Return the profit. Do not change `prices`.

## In the interview

What is the shortest price history where removing the waiting day improves the result?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 137
```
