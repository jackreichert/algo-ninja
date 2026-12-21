# Two oceans

`heights[r][c]` is the height of that cell. Water flows from a cell to a four-way neighbor of equal or lower height. The Pacific touches the top edge and the left edge. The Atlantic touches the bottom edge and the right edge. Return every `[r, c]` that can reach both oceans, sorted by row, then by column.

A cell on an ocean's edge already reaches that ocean. It does not need a downhill step. The result is not the list of cells the water can flow into. It is the list of cells from which both oceans are reachable. Leave `heights` unchanged.

## Contract

```python
def two_oceans(heights: list[list[int]]) -> list[list[int]]:
```

```javascript
export function twoOceans(heights) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
two_oceans([
    [1, 2, 2, 3, 5],
    [3, 2, 3, 4, 4],
    [2, 4, 5, 3, 1],
    [6, 7, 1, 4, 5],
    [5, 1, 1, 2, 4],
]) == [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]
two_oceans([[1]]) == [[0, 0]]
```

The top-right cell touches the Pacific on the top edge and the Atlantic on the right edge, so it is in the list without flowing anywhere. `[2, 2]` is inland. It still reaches both oceans by flowing downhill. A one-cell island touches every edge, so it reaches both.

## Constraints

- Heights are nonnegative integers. Flow is four-way, to an equal or lower neighbor.
- The answer is sorted by row, then by column.
- A border cell reaches the ocean that owns that border.

## In the interview

Searching downhill from every cell repeats the same slopes. Which direction do you walk if you start from the oceans instead?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 162
```
