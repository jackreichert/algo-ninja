# Best stretch

Find the largest sum of any nonempty stretch of consecutive values.

## What a stretch means

A stretch is a solid run of indexes. It can be one index. It can be the whole list. It can be anything in between. The indexes are consecutive: `i`, then `i + 1`, then `i + 2`, with nothing skipped inside the run.

The sum is every value in that run, added together. A negative value inside the run is part of the sum. You cannot drop it and keep the values on both sides. Those two sides are not consecutive once the middle is gone.

You return the sum alone. You do not return the indexes. If several stretches share that largest sum, the number is the same, so either stretch satisfies the tests.

The stretch must contain at least one value. You do not get to pick an empty run and return `0`. When every value is negative, the largest sum is the largest single value. That answer is negative.

An empty list has no stretch. Raise `ValueError` in Python or throw `Error` in JavaScript.

## Contract

```python
def best_stretch(values: list[int]) -> int:
```

```javascript
export function bestStretch(values) {}
```

Return the largest sum.

## Examples

```python
best_stretch([1, -2, 3, 4, -1]) == 7
best_stretch([-2, -1, -3]) == -1
best_stretch([4]) == 4
best_stretch([5, -1, 2]) == 6
```

`[1, -2, 3, 4, -1]` returns `7`, from `3 + 4`.

- `3 + 4 + -1` is `6`.
- `1 + -2 + 3 + 4` is `6`.
- The whole list is `5`.
- `1` alone is `1`.

`[-2, -1, -3]` returns `-1`. Every longer stretch is more negative. The answer is not `0`.

`[4]` returns `4`.

`[5, -1, 2]` returns `6`, from the whole list. `5` alone is `5`. `-1 + 2` is `1`. Skipping the `-1` would leave `5` and `2`, and those two are not a stretch. The `-1` sits between them.

`[2, -5, 3, 1]` returns `4`, from `3 + 1`. The whole list is `1`. `2` alone is `2`.

`[-5, 4, -1, 2, -8, 3]` returns `5`, from `4 + -1 + 2`. The `-1` stays inside the run. `4` alone is `4`. The final `3` alone is `3`. Extending through the `-8` drops the sum to `0`.

`[1, 2, 3]` returns `6`, the whole list.

`[-9, 5, -2, 4, -1, 3, -12]` returns `9`, from `5 + -2 + 4 + -1 + 3`. The run crosses two negative values because keeping them still beats stopping earlier. `5 + -2 + 4` is `7`. `4 + -1 + 3` is `6`. `5` alone is `5`. The `-9` and the `-12` stay outside.

`[]` raises.

## Constraints

- Leave the input data unchanged.
- `1 <= len(values) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Suppose you also need the inclusive start and end indices. Break ties by shortest stretch, then earliest start. How would you handle `[0, 3, -3, 3]`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 07
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
