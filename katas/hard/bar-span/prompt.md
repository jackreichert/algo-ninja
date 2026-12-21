# Bar span

A row of bars stands on a common baseline. Each bar is one unit wide. Find the largest rectangle that fits under their tops.

## What the rectangle is

Choose one or more consecutive bars. The rectangle sits on the baseline and covers the full width of those bars. Its height may be no taller than the shortest bar in the choice. A taller neighbor cannot stick up through the top.

The area is width times height. The width is the number of chosen bars, because each bar is one unit wide. The area is not the sum of the bar heights. You want one rectangle, not the total ink in the skyline.

```text
    #
  # #
# # # #
1 3 2 1
```

Height `2` across the middle two bars has width `2` and area `4`. The bar of height `3` is tall enough for that rectangle. The bar of height `2` sets the top. Height `1` across all four bars also has area `4`. The single bar of height `3` has area `3`. The largest area is `4`. The sum of the heights is `7`, and that is not the answer.

```text
#   #
# # #
2 1 2
```

Height `1` across all three bars has area `3`. A single bar of height `2` has area `2`. The answer is `3`, not the sum `5`.

A bar of height `0` is valid. Any rectangle that includes it has height `0` and area `0`. Return `0` for an empty row. One bar of height `4` has area `4`. Three bars of height `2` have area `6`.

Raise `ValueError` if any height is negative. In JavaScript, throw `Error` for `ValueError`.

## Contract

```python
def bar_span(heights: list[int]) -> int:
```

```javascript
export function barSpan(heights) {}
```

## Examples

```python
bar_span([1, 3, 2, 1]) == 4
bar_span([2, 1, 2]) == 3
bar_span([]) == 0
bar_span([2, 2, 2]) == 6
bar_span([0, 0]) == 0
bar_span([4]) == 4
```

`bar_span([1, -1])` raises.

## Constraints

- Leave the input data unchanged.
- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(n) extra memory.

## In the interview

If the result also had to identify the bars covered by the rectangle, what would you return for the first example? How would you resolve ties?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 34
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
