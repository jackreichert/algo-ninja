# Two deals

`prices` lists a share price for each day. You may complete at most two buy-then-sell pairs. Return the maximum profit.

You hold at most one share, and you must sell before you buy again. Skipping a day is allowed. One deal is allowed when a second deal would not help. A falling list returns `0`, not a negative number.

## Contract

```python
def two_deals(prices: list[int]) -> int:
```

```javascript
export function twoDeals(prices) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
two_deals([3, 3, 5, 0, 0, 3, 1, 4]) == 6
two_deals([1, 2, 3, 4, 5]) == 4
two_deals([7, 6, 4, 3, 1]) == 0
```

`[3, 3, 5, 0, 0, 3, 1, 4]` buys at `0` and sells at `3`, then buys at `1` and sells at `4`. That is `3 + 3`. One deal from `0` to `4` is only `4`. The rising list is one deal from `1` to `5`. The falling list never sells above its buy.

## Constraints

- Prices are nonnegative integers.
- Up to `100_000` days.
- An empty list returns `0`.
- Leave `prices` unchanged.

## In the interview

The second buy is paid for with profit from the first sale. What changes if a third deal were allowed?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 183
```
