# Quiet sum

Return the largest sum you can make by picking scores from one row, without picking two that sit next to each other.

## What a choice is

`values` is one row of scores. Index 0 is the first score. Two positions are neighbors when their indexes differ by 1. In a row of three or more, the first score and the last score are not neighbors.

Equal scores at different indexes are different choices. You may pick both ends of `[4, 1, 4]`. You may not pick both of a pair that sits side by side.

You may skip any score, including a score larger than its neighbors. You may pick nothing. The empty row returns `0`.

Return the sum, not the indexes.

## Contract

```python
def quiet_sum(values: list[int]) -> int:
```

```javascript
export function quietSum(values) {}
```

Raise `ValueError` if any score is negative. Zero is allowed.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```text
index  0  1  2  3  4
score  2  7  9  3  1
pick   2     9     1
```

```python
quiet_sum([2, 7, 9, 3, 1]) == 12
quiet_sum([1, 2]) == 2
quiet_sum([5]) == 5
quiet_sum([]) == 0
quiet_sum([4, 1, 4]) == 8
quiet_sum([0, 0, 0]) == 0
quiet_sum([2, 1, 1, 2]) == 4
quiet_sum([9, 1, 1, 9]) == 18
quiet_sum([6, 10, 6, 0, 5]) == 17
```

The marked picks sum to `2 + 9 + 1 = 12`. The scores `7` and `9` are neighbors, so they cannot both be picked.

`[1, 2]` cannot contribute both scores. The larger one alone is `2`.

`[4, 1, 4]` picks the two `4`s. They are not neighbors. The middle `1` is skipped.

`[2, 1, 1, 2]` picks the two ends. `[9, 1, 1, 9]` does the same. The ends are not neighbors in a row of four.

```text
index  0   1  2  3  4
score  6  10  6  0  5
pick   6      6     5
```

Those picks sum to `17`. Picking `10` and `5` sums only to `15`. Skipping the larger middle score is allowed. `[0, 0, 0]` sums to `0` no matter which zeros you pick.

`quiet_sum([1, -1, 1])` raises.

## Constraints

- Leave the input data unchanged.
- `0 <= len(values) <= 100_000`
- Aim for O(n) time and O(1) extra memory.

## In the interview

Suppose the scores form a circle, so the first and last positions are neighbors. How would that affect your solution for one, two or many scores?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 76
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
