# Unmakeable change

You have a handful of coins. Each coin may be used once. Find the smallest positive amount you cannot make.

## Contract

```python
def unmakeable_change(coins: list[int]) -> int:
```

```javascript
export function unmakeableChange(coins) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Coins are positive integers. The input may be unsorted. You may use each coin at most once.

Raise `ValueError` when any coin is less than 1.

If you have no coins, the answer is 1.

## Examples

```python
unmakeable_change([1, 2, 5]) == 4
unmakeable_change([1, 1, 1, 1]) == 5
unmakeable_change([2]) == 1
unmakeable_change([]) == 1
```

With 1 and 2 you can make 1, 2, and 3. You cannot make 4. The 5 does not fill that hole.

## Constraints

- `0 <= len(coins) <= 10_000`
- Aim for O(n log n) time, dominated by the sort.

## In the interview

Suppose you can make every amount from 0 through 7. Compare adding a coin worth 8 with one worth 9. Why can no later coin repair a gap if the remaining coins are sorted?

```bash
uv run dojo test 22
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
