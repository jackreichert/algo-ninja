# Pair sum

Find two different positions in `values` whose numbers add up to `target`. Return their zero-based indices.

## Contract

```python
def pair_sum(values: list[int], target: int) -> list[int] | None:
```

```javascript
export function pairSum(values, target) {}
```

Return `[i, j]` with `i < j` and `values[i] + values[j] == target`. Prefer the smallest possible `j`. If several pairs share that `j`, choose the smallest `i`.

If there is no pair, return `None` in Python or `null` in JavaScript.

## Examples

```python
pair_sum([2, 7, 11, 15], 9) == [0, 1]
pair_sum([3, 2, 4], 6) == [1, 2]
pair_sum([3, 3], 6) == [0, 1]
pair_sum([1, 2, 3], 7) is None
```

For `[2, 2, 5]` and target `7`, both pairs end at index 2, so `[0, 2]` wins. For `[1, 3, 7, 0, 9]` and target `10`, `[1, 2]` beats `[0, 4]` because 2 is smaller than 4.

## Constraints

- `0 <= len(values) <= 100_000`
- Values may be negative or zero.
- Use each index at most once.
- Aim for one pass and O(n) extra memory.

## In the interview

Suppose you had to prefer the smallest `i` first, then the smallest `j`. Would your approach still work? Give an input where the two rules select different pairs.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 25
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
