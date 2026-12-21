# Fee stretch

`prices` lists a share price for each day. You may complete as many buy-then-sell pairs as you want. Each sale pays `fee` once. Return the maximum profit.

You hold at most one share. You must sell before you buy again. A sale whose gain does not cover `fee` is skipped. If no sale helps, the profit is `0`. This is not a single forced trade.

## Contract

```python
def fee_stretch(prices: list[int], fee: int) -> int:
```

```javascript
export function feeStretch(prices, fee) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
fee_stretch([1, 3, 2, 8, 4, 9], 2) == 8
fee_stretch([1, 3], 3) == 0
```

`[1, 3, 2, 8, 4, 9]` with fee `2` sells the share bought at `1` when the price is `8`, for `5` after the fee, then buys at `4` and sells at `9` for `3` more. The total is `8`. Buying at `1` and selling at `3` with fee `3` loses money, so the profit stays `0`.

## Constraints

- `prices` may be empty. A missing trade is profit `0`.
- Prices and `fee` are nonnegative integers.
- Up to `100_000` days.
- Leave `prices` unchanged.

## In the interview

You can restate the fee as part of the buy price or as part of the sale. What goes wrong if you charge it on both?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 182
```
