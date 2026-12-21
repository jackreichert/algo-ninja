# Widest hold

Each entry of `heights` is a wall. Pick two different walls. The water they hold is a rectangle between them. Return the largest rectangle.

## What a choice means

Wall `i` stands at index `i` and is `heights[i]` units tall. Indexes start at 0. The walls are in a row, one index apart. You do not move them.

For indexes `i` and `j`, with `i < j`, the width is `j - i`. That is the distance between the indexes. It is not `j - i - 1`, and it is not the number of walls in between.

The height of the rectangle is the shorter of the two chosen walls. The taller wall does not add height. Water above the shorter wall spills.

The capacity of that pair is the width times the shorter height:

`(j - i) * min(heights[i], heights[j])`

Walls between `i` and `j` do not change this number. They do not raise the water, and they do not lower it. This is not water sitting in the dips of the whole row. Only the two walls you chose matter.

The result is the largest capacity among every pair. It may come from a wide pair of short walls, or from a narrower pair of taller walls. The two tallest walls are not automatically the answer. The pair farthest apart is not automatically the answer.

Fewer than two walls means there is no pair. The result is `0`. That covers an empty list and a list of one wall.

A negative height is invalid in any list, including a list of one wall. Raise `ValueError` in Python or throw `Error` in JavaScript. Do not return a capacity for that list.

## Contract

```python
def widest_hold(heights: list[int]) -> int:
```

```javascript
export function widestHold(heights) {}
```

Return the largest capacity, or `0` when there are fewer than two walls.

## Examples

```python
widest_hold([1, 3, 2, 5, 4]) == 9
widest_hold([2, 1, 2]) == 4
widest_hold([5]) == 0
```

```text
index:  0  1  2  3  4
height: 1  3  2  5  4
```

The pair at indexes 1 and 4 has width `4 - 1 = 3`. The heights are 3 and 4, so the shorter is 3. The capacity is `3 * 3 = 9`. The walls at indexes 2 and 3 sit between them and do not change it. The extra height of the wall of 4 has nothing as tall across from it, so it does not count. This is the largest pair. `widest_hold([1, 3, 2, 5, 4])` returns `9`.

`[2, 1, 2]` uses the two ends. The width is 2 and the shorter height is 2, so the capacity is 4. The middle wall of 1 is ignored.

`[4, 9, 4]` returns `8`. The ends are width 2 and the shorter height is 4, so the capacity is 8. Each end paired with the middle has width 1. Those capacities are 4. The extra height of 9 has nothing as tall across from it, so it does not count.

`[1, 2, 4, 3]` returns `4`. The farthest pair, indexes 0 and 3, has capacity `3 * 1 = 3`. The two tallest, 4 and 3, have capacity `1 * 3 = 3`. Indexes 1 and 3 have width 2 and shorter height 2, which is 4.

`[5]` returns `0`. `[]` returns `0`.

`[1, -1]` raises. The `-1` is not a wall height you can use.

## Constraints

- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Would your approach still work if the walls were at irregularly spaced positions given in increasing order? Explain how the distance affects your reasoning.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 04
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
