# Fewest coins

Return the fewest coins that add up to exactly `amount`.

## What you may spend

`coins` lists denominations. A denomination is a coin's value, not a limit on how many you may spend.

You have an unlimited supply of each value. A value listed once may still be used many times. Two `5`s can make `10` when `5` appears only once. Listing the same value twice does not add a new value, and it does not cap how often you may use it.

Order in `coins` does not matter. A larger coin is not always part of a smallest collection. Taking the largest coin first can leave a remainder that costs more coins than a different mix.

Return the number of coins, not the coins themselves. Return `None` when no mix hits the amount exactly.

## Contract

```python
def fewest_coins(amount: int, coins: list[int]) -> int | None:
```

```javascript
export function fewestCoins(amount, coins) {}
```

With no denominations, only an amount of zero is possible. Zero coins make amount `0`. Any positive amount is impossible.

Raise `ValueError` when `amount` is negative, or when any denomination is below 1. Check the denominations even when `amount` is `0`. Zero is not a legal denomination. For legal denominations, amount `0` returns `0`.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```python
fewest_coins(10, [1, 5, 6]) == 2
fewest_coins(11, [1, 5, 6]) == 2
fewest_coins(6, [1, 3, 4]) == 2
fewest_coins(30, [25, 10, 1]) == 3
fewest_coins(7, [1, 3, 4, 5]) == 2
fewest_coins(4, [1, 1, 3]) == 2
fewest_coins(8, [5, 4, 4, 1]) == 2
fewest_coins(3, [2]) is None
fewest_coins(2, []) is None
fewest_coins(1, [2, 5]) is None
fewest_coins(0, [2]) == 0
fewest_coins(0, []) == 0
```

Two `5`s make `10`. For `11`, one `6` and one `5` make two coins.

For `6` with `[1, 3, 4]`, two `3`s use two coins. One `4` leaves `2`, and two `1`s bring that mix to three coins.

For `30` with `[25, 10, 1]`, three `10`s use three coins. One `25` leaves `5`, and five `1`s bring that mix to six coins.

For `7`, one `3` and one `4` use two coins. For `8` with `[5, 4, 4, 1]`, two `4`s use two coins. The repeated `4` is still just the value `4`. One `5` plus three `1`s uses four coins.

`3` cannot be made from `2`s. `2` cannot be made from an empty list. `1` cannot be made from `2` and `5`.

`fewest_coins(-1, [1])` raises. `fewest_coins(3, [1, 0])` raises. `fewest_coins(0, [0])` raises. The zero denomination is illegal even though the amount is zero.

## Constraints

- Leave the input data unchanged.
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
