# Bar span

A row of unit-width bars stands on a common baseline. Find the largest rectangle that fits under their tops.

## Contract

```python
def bar_span(heights: list[int]) -> int:
```

```javascript
export function barSpan(heights) {}
```

Choose one or more consecutive bars. The rectangle rests on the baseline, spans the full width of those bars and may be no taller than any of them. Return its area, width times height, maximized over all choices.

Return `0` for an empty row. A bar of height zero is valid. Raise `ValueError` for any negative height.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
bar_span([1, 3, 2, 1]) == 4
bar_span([2, 1, 2]) == 3
bar_span([]) == 0
```

In the first example, height 2 across the middle two bars is area 4. Height 1 across all four bars is also 4. The single bar of height 3 is area 3.

## Constraints

- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(n) extra memory.

## In the interview

If the result also had to identify the bars covered by the rectangle, what would you return for the first example? How would you resolve ties?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 34
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
