# Fewest coins

Return the fewest coins needed to make exactly `amount`. You have an unlimited supply of each listed denomination.

## Contract

```python
def fewest_coins(amount: int, coins: list[int]) -> int | None:
```

```javascript
export function fewestCoins(amount, coins) {}
```

Return `None` if no combination works. With no denominations, only zero is possible. Repeated denominations do not change the answer.

Raise `ValueError` if `amount` is negative or any denomination is below 1. This validation applies even when `amount` is zero. For valid denominations, zero requires `0` coins.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```python
fewest_coins(10, [1, 5, 6]) == 2
fewest_coins(11, [1, 5, 6]) == 2
fewest_coins(3, [2]) is None
fewest_coins(0, [2]) == 0
fewest_coins(0, []) == 0
```

Two `5`s make `10`, even though `5` appears only once in the input. For `11`, use `6 + 5`.

## Constraints

- `0 <= amount <= 10_000`
- `0 <= len(coins) <= 100`
- Aim for O(amount * denominations) time.

## In the interview

How would you return an actual collection of coins as well as its size? What would you do if several collections were equally small?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 78
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
