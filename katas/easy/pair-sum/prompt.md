# Pair sum

Find two different positions in `values` whose numbers add up to `target`. Return their zero-based indexes.

## What you are choosing

Index 0 is the first value. The two indexes must be different. A value cannot be added to itself by using its only copy twice. `[4]` and target `8` has no pair. `[4, 2]` and target `8` has no pair either.

Return `[i, j]` with `i < j` and `values[i] + values[j] == target`.

The order is fixed when more than one pair works:

1. Choose the smallest possible later index, `j`.
2. If several pairs share that `j`, choose the smallest earlier index, `i`.

This is not "any pair." It is also not "the smallest `i` first."

For `[1, 3, 7, 0, 9]` and target `10`, the pairs are indexes `[0, 4]` (1 + 9) and `[1, 2]` (3 + 7). The later index 2 is smaller than 4, so the result is `[1, 2]`. The pair that starts further left loses.

For `[2, 2, 5]` and target `7`, both pairs end at index 2. The smaller start is index 0, so the result is `[0, 2]`, not `[1, 2]`.

Values may be negative or zero. If no pair exists, return `None` in Python or `null` in JavaScript. An empty list and a one-value list have no pair.

## Contract

```python
def pair_sum(values: list[int], target: int) -> list[int] | None:
```

```javascript
export function pairSum(values, target) {}
```

## Examples

```python
pair_sum([2, 7, 11, 15], 9) == [0, 1]
pair_sum([3, 2, 4], 6) == [1, 2]
pair_sum([3, 3], 6) == [0, 1]
pair_sum([5, 5], 10) == [0, 1]
pair_sum([5, 1, 5], 10) == [0, 2]
pair_sum([1, 4, 2, 3], 5) == [0, 1]
pair_sum([1, 8, 8], 9) == [0, 1]
pair_sum([2, 2, 5], 7) == [0, 2]
pair_sum([1, 3, 7, 0, 9], 10) == [1, 2]
pair_sum([-1, 0, 1], 0) == [0, 2]
pair_sum([0, 0], 0) == [0, 1]
pair_sum([-3, -1, 4], 1) == [0, 2]
pair_sum([1, 2, 3], 7) is None
pair_sum([], 0) is None
pair_sum([5], 10) is None
pair_sum([4], 8) is None
pair_sum([4, 2], 8) is None
```

In `[1, 4, 2, 3]` with target `5`, both `[0, 1]` and `[2, 3]` add up. The later index 1 is smaller than 3, so `[0, 1]` wins. Two copies of `5` are two positions. One copy of `5` is not a pair with itself.

## Constraints

- Leave the input data unchanged.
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
