# Fewest coins

You have unlimited coins of the given denominations. Make exactly `amount` with as few coins as possible.

## Contract

```python
def fewest_coins(amount: int, coins: list[int]) -> int | None:
```

```javascript
export function fewestCoins(amount, coins) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return the number of coins. Return `None` when the amount cannot be made.

`amount == 0` returns 0. You make nothing with no coins.

Raise `ValueError` when `amount < 0` or any coin is less than 1.

Denominations may repeat. A repeat is the same denomination.

## Examples

```python
fewest_coins(10, [1, 5, 6]) == 2
fewest_coins(11, [1, 5, 6]) == 2
fewest_coins(3, [2]) is None
fewest_coins(0, [2]) == 0
fewest_coins(0, []) == 0
```

`6 + 5` makes 11 with two coins. For 10, two 5s are enough.

## Constraints

- `0 <= amount <= 10_000`
- `0 <= len(coins) <= 100`
- Aim for O(amount * denominations) time.

## In the interview

Compare targets 10 and 11 with coins 1, 5 and 6. For which target does choosing the largest coin that fits fail? How would you return the actual coins as well as their count?

```bash
uv run dojo test 78
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
