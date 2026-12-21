# Unmakeable change

Find the smallest positive integer amount you cannot make by adding coins from `coins`.

## What you can make

Each entry is one coin. You may use that coin once or not at all. You do not have to use every coin. Two entries with the same number are two coins, not one coin you may spend twice. The list may arrive unsorted. Order does not change which sums you can make.

A sum is the total of the coins you chose. The empty choice sums to `0`. Zero is not a positive amount, so that choice does not count as making `1`.

The positive amounts are `1`, then `2`, then `3`, and so on. Return the smallest one that is not a sum of any choice. A hole in the middle counts, even when some larger amount is possible. An amount you can make does not cancel a smaller amount you cannot make.

If the coins can make every amount from `1` through their total, the answer is one past that total. If some smaller amount is impossible, that smaller amount is the answer. A coin larger than the hole does not fill the hole.

An empty list can make no positive amount. The answer is `1`. A list whose smallest coin is already greater than `1` also leaves `1` impossible.

A coin worth less than `1` is invalid. That includes `0` and every negative. Raise `ValueError` in Python or throw `Error` in JavaScript. Do not skip the bad coin and answer from the rest.

## Contract

```python
def unmakeable_change(coins: list[int]) -> int:
```

```javascript
export function unmakeableChange(coins) {}
```

Return the smallest positive amount you cannot make.

## Examples

```python
unmakeable_change([1, 2, 5]) == 4
unmakeable_change([1, 1, 1, 1]) == 5
unmakeable_change([2]) == 1
unmakeable_change([]) == 1
```

`[1, 2, 5]` can make `1`, `2`, and `1 + 2 = 3`. It cannot make `4`. The `5` is already larger than `4`, and `1 + 2` falls short of `4`. The answer is `4`, even though `5`, `6`, `7`, and `8` are possible.

`[1, 1, 1, 1]` is four separate coins. They make `1`, `2`, `3`, and `4`. They cannot make `5`. The answer is `5`.

`[2]` can make `2`, and it cannot make `1`. The answer is `1`, not `2`.

`[]` cannot make `1`. The answer is `1`.

`[1, 3]` can make `1`, `3`, and `4`. It cannot make `2`. The `3` is too large to fill that hole. The answer is `2`.

`[1, 1, 3]` can make every amount from `1` through `5`. Two `1`s make `2`. The `3` plus those `1`s make `3`, `4`, and `5`. Nothing makes `6`. The answer is `6`.

`[8, 1, 1, 3]` has the same hole. The extra `8` is larger than `6`, so it does not make `6`. The answer is `6`.

`[5, 1, 1, 1, 2]` is unsorted. The coins are three `1`s, a `2`, and a `5`. They make every amount from `1` through their total, `10`. The answer is `11`.

`[6, 4, 5, 1, 2, 3]` can make every amount from `1` through `21`. The answer is `22`.

`[1, 0]` raises. `[-1]` raises.

## Constraints

- Leave the input data unchanged.
- `0 <= len(coins) <= 10_000`
- Aim for O(n log n) time.

## In the interview

How would the answer change if you could use each denomination any number of times? Explain what happens for `[1, 2, 5]` and `[2, 5]`.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 22
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
