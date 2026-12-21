# Balloon burst

`nums` is a row of balloon scores. Bursting a balloon scores the product of its own score and the nearest balloons that are still up on the left and on the right. Balloons outside the row score 1. Return the largest total you can earn by bursting every balloon. An empty row scores 0.

The result is not the product of the scores, and it is not the total from bursting left to right. The order changes the neighbors, so it changes the product. Leave `nums` unchanged.

## Contract

```python
def balloon_burst(nums: list[int]) -> int:
```

```javascript
export function balloonBurst(nums) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
balloon_burst([3, 1, 5, 8]) == 167
balloon_burst([1, 5]) == 10
balloon_burst([]) == 0
```

On `[1, 5]`, bursting 1 first scores `1 * 1 * 5 = 5`, then 5 scores `1 * 5 * 1 = 5`, and the total is 10. Bursting 5 first scores 5 and leaves 1 between the two walls, which scores 1, for a total of 6. The larger order is the answer.

## Constraints

- Scores are positive integers.
- The row is short enough that a cubic table is acceptable.
- Walls outside the row contribute 1 and are never burst.

## In the interview

Why is it easier to decide the last balloon burst inside an open span than the first one?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 148
```
