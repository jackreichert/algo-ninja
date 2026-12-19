# Bar span

Bars of various heights stand side by side, each one unit wide. A span is a rectangle of equal height sitting on the baseline, using contiguous bars. A bar may be taller than the rectangle. Return the largest area.

## Contract

```python
def bar_span(heights: list[int]) -> int:
```

```javascript
export function barSpan(heights) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

A height is zero or more. Raise `ValueError` when a height is negative. An empty row has area 0. A bar of height 0 contributes no area of its own.

## Examples

```python
bar_span([1, 3, 2, 1]) == 4
bar_span([2, 1, 2]) == 3
bar_span([]) == 0
```

Height 2 across the middle two bars is area 4. Height 1 across all four bars is also 4. The single bar of height 3 is area 3.

## Constraints

- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(n) stack memory.

## In the interview

The nearest shorter bar on the left and the nearest shorter bar on the right bound the widest rectangle that uses this bar as its height. How does one stack find both bounds?

```bash
uv run dojo test 34
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
