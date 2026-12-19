# Caught rain

Bars of various heights stand in a row. Rain falls. Water is caught in a dip when a taller or equal bar stands somewhere to the left and somewhere to the right. Return how many units are caught.

## Contract

```python
def caught_rain(heights: list[int]) -> int:
```

```javascript
export function caughtRain(heights) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

A unit is a 1-by-1 block above a bar, up to the lower of the tallest bar on its left and the tallest bar on its right. The bars themselves are not water.

A height is zero or more. Raise `ValueError` when a height is negative. An empty row catches nothing.

## Examples

```python
caught_rain([2, 0, 1, 0, 3]) == 5
caught_rain([3, 0, 0, 3]) == 6
caught_rain([1, 2, 3]) == 0
caught_rain([1, 0, 4, 0, 2]) == 3
caught_rain([2, 0, 3, 0, 4, 0, 2]) == 7
caught_rain([2, 3, 0, 4, 0, 0, 2]) == 7
```

Above the first dip, the left max is 2 and the right max is 3, so two units sit on the zero. The bar of height 1 holds one unit. The next zero holds two.

A tall bar in the middle splits the row. In `[1, 0, 4, 0, 2]` the 4 holds nothing. One unit sits on the left zero, under the bar of height 1. Two units sit on the right zero, under the bar of height 2.

`[2, 0, 3, 0, 4, 0, 2]` holds three pits. Two units sit between the 2 and the 3. Three units sit between the 3 and the 4. Two units sit between the 4 and the final 2. The 3 and the 4 stay dry.

## Constraints

- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

A stack of decreasing bars can compute the same number, one basin at a time. When would you reach for that instead of the two ends?

```bash
uv run dojo test 05
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
