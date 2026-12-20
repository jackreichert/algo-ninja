# Quiet sum

Return the largest sum you can earn by choosing scores from a row without choosing neighboring positions.

## Contract

```python
def quiet_sum(values: list[int]) -> int:
```

```javascript
export function quietSum(values) {}
```

Two positions are neighbors if their indices differ by one. Equal scores at different positions are separate choices. You may choose nothing, so an empty list returns `0`.

Raise `ValueError` if any score is negative.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
quiet_sum([2, 7, 9, 3, 1]) == 12
quiet_sum([1, 2]) == 2
quiet_sum([5]) == 5
quiet_sum([]) == 0
```

In the first example, positions 0, 2 and 4 give `2 + 9 + 1 = 12`. Choosing both `7` and `9` would break the rule.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n) time and O(1) extra memory.

## In the interview

Suppose the scores form a circle, so the first and last positions are neighbors. How would that affect your solution for one, two or many scores?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 76
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
