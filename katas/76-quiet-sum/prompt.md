# Quiet sum

A list of non-negative scores sits in a row. Pick a subset with the largest sum. You may not pick two scores that are next to each other. You may skip any score, including every score.

## Contract

```python
def quiet_sum(values: list[int]) -> int:
```

```javascript
export function quietSum(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return that sum. An empty list returns 0.

Raise `ValueError` when any value is negative.

## Examples

```python
quiet_sum([2, 7, 9, 3, 1]) == 12
quiet_sum([1, 2]) == 2
quiet_sum([5]) == 5
quiet_sum([]) == 0
```

`2 + 9 + 1` is 12. `7 + 3` is 10. `7 + 1` is 8.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n) time and O(1) extra memory.

## In the interview

Suppose the scores form a circle, so the first and last entries are neighbors. How would you reuse your linear solution? Check your reasoning on a single score and on two scores.

```bash
uv run dojo test 76
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
