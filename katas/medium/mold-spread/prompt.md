# Mold spread

A grid holds empty cells, fresh cells, and ripe cells. How many minutes until every fresh cell is ripe?

## What you are given

Each cell is an integer. `0` is empty. `1` is fresh. `2` is ripe. No other integer is a cell.

Rows are lists of those integers. Every row has the same length. An empty grid has no rows.

Ripeness spreads only to the cell directly above, below, left, or right. A diagonal neighbor does not count. An empty cell never becomes ripe, and it blocks the spread.

Time moves in minutes, and every ripe cell acts at once. At the start of a minute, each cell that is already ripe ripens the fresh cells beside it. Those cells become ripe together at the end of that minute. They do not spread further until the next minute. A fresh cell next to two ripe cells still takes one minute, not two.

The number you return is how many minutes pass before the last fresh cell ripens. It is not the count of fresh cells. If any fresh cell can never ripen, the answer is `-1`, not the minutes used by the cells that can.

## Contract

```python
def mold_spread(grid: list[list[int]]) -> int:
```

```javascript
export function moldSpread(grid) {}
```

Return that number of minutes. Return `0` when the grid starts with no fresh cells. An empty grid has no fresh cells, so it returns `0`. A grid of only empty and ripe cells returns `0`.

Return `-1` when at least one fresh cell never shares a side with a cell that becomes ripe. A fresh cell with no ripe cell anywhere on its side of the walls returns `-1`.

Raise `ValueError` when row lengths differ or any cell is not `0`, `1`, or `2`. Leave `grid` unchanged. Do not write the ripening back into the caller's rows.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```text
2 1
1 1
```

```python
mold_spread([[2, 1], [1, 1]]) == 2
```

Minute 0 is the grid above. During minute 1 the ripe cell ripens the fresh cell on its right and the fresh cell below it:

```text
2 2
2 1
```

During minute 2 the remaining fresh cell, which now shares a side with a ripe cell, ripens. The answer is 2. That corner cell was not next to the original ripe cell, so it could not ripen in minute 1.

```text
2 1 0
1 0 1
```

```python
mold_spread([[2, 1, 0], [1, 0, 1]]) == -1
```

The bottom-right `1` shares sides only with empty cells. Those stay empty. Some other fresh cells can ripen. One fresh cell that never can is enough. The answer is `-1`, not the minutes the other cells needed.

```text
2 0
0 1
```

The fresh cell meets the ripe cell only at a corner. `mold_spread([[2, 0], [0, 1]])` is `-1`.

```python
mold_spread([[0, 2]]) == 0
mold_spread([]) == 0
mold_spread([[1]]) == -1
mold_spread([[2, 1]]) == 1
```

`[[1]]` has a fresh cell and no ripe cell, so it never ripens. `[[2, 1]]` takes one minute. After that call the caller's grid is still `[[2, 1]]`.

`[[2, 3]]` raises. `[[1, 1], [1]]` raises because the rows have different lengths.

## Constraints

- Up to a few hundred rows and columns.
- Aim for one visit per cell.

## In the interview

What result should a row of five cells give when both ends are ripe and the middle three are fresh? Explain what changes each minute.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 53
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
