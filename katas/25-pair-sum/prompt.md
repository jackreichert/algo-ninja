# Pair sum

A handoff window is a target number of minutes. You have a list of shift lengths. Find two different shifts that add up to that window.

## Contract

```python
def pair_sum(values: list[int], target: int) -> list[int] | None:
```

```javascript
export function pairSum(values, target) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return the indexes of two different items that add up to `target`.

Return zero-based indexes `[i, j]` with `i < j`. Choose the smallest possible `j`, then the smallest `i` for that `j`. For example, `[2, 2, 5]` with target `7` gives `[0, 2]`.

Return `None` when no pair exists.

## Examples

```python
pair_sum([2, 7, 11, 15], 9) == [0, 1]
pair_sum([3, 2, 4], 6) == [1, 2]
pair_sum([3, 3], 6) == [0, 1]
pair_sum([1, 2, 3], 7) is None
```

## Constraints

- `0 <= len(values) <= 100_000`
- Values may be negative or zero.
- Use each index at most once.
- Aim for one pass and O(n) extra memory.

## In the interview

For `[1, 3, 7, 0, 9]` and target `10`, both `[0, 4]` and `[1, 2]` work. At which index can you stop, and why can no later match improve the answer? Give a separate example where replacing an earlier index with a later one changes the answer.

```bash
uv run dojo test 25
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
