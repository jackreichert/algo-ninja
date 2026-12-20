# Caught rain

Each entry in `heights` gives the height of a bar one unit wide. After heavy rain, water fills the dips and spills over either end of the row. Return the total amount of water left.

## Contract

```python
def caught_rain(heights: list[int]) -> int:
```

```javascript
export function caughtRain(heights) {}
```

Count one unit for each filled 1-by-1 space above a bar. Water can stay at a given level only if a bar on each side reaches that level. An empty row holds `0` units.

For any negative height, raise `ValueError` in Python or throw `Error` in JavaScript.

## Examples

```python
caught_rain([2, 0, 1, 0, 3]) == 5
caught_rain([3, 0, 0, 3]) == 6
caught_rain([1, 2, 3]) == 0
caught_rain([1, 0, 4, 0, 2]) == 3
caught_rain([2, 0, 3, 0, 4, 0, 2]) == 7
caught_rain([2, 3, 0, 4, 0, 0, 2]) == 7
```

In the first example, the water depths are `[0, 2, 1, 2, 0]`, totaling 5. In `[1, 0, 4, 0, 2]`, the two dips hold 1 and 2 units respectively.

## Constraints

- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Could raising just one bar increase the total water retained? Could it decrease it? Give examples and explain how your solution accounts for each change.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 05
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
