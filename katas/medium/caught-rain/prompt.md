# Caught rain

Each entry in `heights` is a bar, one unit wide. Rain falls, fills the dips, and spills off either open end. Return how much water stays above the bars.

## What a depth means

The bars stay where they are. You do not remove one to make a container. Index `i` has a bar of height `heights[i]`. A height of `0` is a bar with no blocks. It can still hold water on top of it.

Count one unit for each filled 1-by-1 space above a bar. The bar itself is not water. The total is the sum of the depths, one depth per index.

Water can stay at a given level only if some bar on the left reaches that level and some bar on the right reaches that level. Above index `i`, look at the tallest bar strictly to the left and the tallest bar strictly to the right. The water line is the shorter of those two. The depth is that line minus `heights[i]`. If the bar already reaches the line, the depth is `0`. If there is no bar on the left, or no bar on the right, the water spills off that open end and the depth is `0`.

The two end indexes therefore hold no water. A rising row, a falling row, and a flat row hold none. A dip holds water. A later, shorter wall can cap a dip even when a taller wall stands farther away.

An empty row has no bars and holds `0`.

A negative height is invalid. Raise `ValueError` in Python or throw `Error` in JavaScript. Do not return a total for that row.

## Contract

```python
def caught_rain(heights: list[int]) -> int:
```

```javascript
export function caughtRain(heights) {}
```

Return the total water. Return `0` for an empty row.

## Examples

```python
caught_rain([2, 0, 1, 0, 3]) == 5
caught_rain([3, 0, 0, 3]) == 6
caught_rain([1, 2, 3]) == 0
caught_rain([1, 0, 4, 0, 2]) == 3
caught_rain([2, 0, 3, 0, 4, 0, 2]) == 7
caught_rain([2, 3, 0, 4, 0, 0, 2]) == 7
```

```text
index:  0 1 2 3 4
height: 2 0 1 0 3

    #
#~~~#
#~#~#
```

`~` is water. The depths are `[0, 2, 1, 2, 0]`, and the total is 5.

Above index 1, the tallest bar on the left is 2 and the tallest on the right is 3. The line is 2. The bar is 0, so the depth is 2. Above index 2 the same line is 2 and the bar already uses 1, so the depth is 1. Index 0 has no bar on its left. Index 4 has no bar on its right.

`[3, 0, 0, 3]` holds 3 above each zero. The total is 6. The outer bars are equal, so the line between them is 3.

`[1, 2, 3]` holds `0`. Index 1 has a tallest left bar of 1, which is already below the bar of 2. The ends have an open side.

`[1, 0, 4, 0, 2]` holds 1 above the first zero and 2 above the second. The total is 3. The second dip sees a left max of 4 and a right max of 2, so the line is 2, not 4.

`[2, 0, 3, 0, 4, 0, 2]` holds depths `0, 2, 0, 3, 0, 2, 0`. The total is 7. The last dip is capped by the final bar of 2, even though a bar of 4 stands to its left.

`[2, 3, 0, 4, 0, 0, 2]` also holds 7. The single zero between 3 and 4 holds 3. Each of the next two zeros holds 2, capped by the final bar of 2.

`[2, 2, 2]` is flat. The line never rises above a bar. The total is `0`.

`[4, 1, 4]` holds 3 above the middle bar.

`[]` holds `0`.

`[1, -2, 1]` raises. The `-2` is not a bar height.

## Constraints

- Leave the input data unchanged.
- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Could raising just one bar increase the total water retained? Could it decrease it? Give examples and explain how your solution accounts for each change.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 05
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
