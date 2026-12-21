# Coin ways

`coins` are distinct positive integers. Return how many combinations make `amount`. Order does not matter. Fewest coins, kata 78, counts the coins in one pile. This counts the piles.
Amount 0 is 1, the empty combination, even when the coin list is empty. An amount you cannot make is 0. `1 + 2` and `2 + 1` are the same combination.

## Contract

```python
def coin_ways(coins: list[int], amount: int) -> int:
```

```javascript
export function coinWays(coins, amount) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
coin_ways([1, 2, 5], 5) == 4
coin_ways([2], 3) == 0
coin_ways([2], 0) == 1
```

The four ways to make 5 are five 1s, three 1s and one 2, one 1 and two 2s, and one 5. A lone 2 cannot make 3. Making 0 uses no coins, so that is one way.

## Constraints

- `amount` is at least 0 and at most `10_000`.
- Coins are distinct and positive. There are at most a few hundred.
- Count combinations. A coin may be reused. Leave `coins` unchanged.

## In the interview

Fewest coins walks an amount and tries every coin inside. Why does the outer loop have to be the coin when you want combinations instead of permutations?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 123
```
