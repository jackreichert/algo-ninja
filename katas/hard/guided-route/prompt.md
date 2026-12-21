# Guided route

Return the minimum cost of a walk from `S` to `E` on a rectangular floor plan.

## What a cell costs

Each string is one row. Each character is one cell. The first string is row 0. The first character of a row is column 0.

A step changes the row by 1, or the column by 1, but not both. That is up, down, left, or right. It is not a diagonal. A step cannot leave the plan. The row above row 0 does not exist, and the plan does not wrap around.

You pay when you enter a cell. You begin on `S` already, at cost 0. Do not step onto `S` again.

- `.` is open floor. Entering it costs 1.
- `2` through `9` cost that digit to enter. The character `"2"` costs 2.
- `E` is the exit. Entering it costs 1. The walk ends on `E`. The cost includes that entry.
- `#` is a wall. You cannot enter it.
- `0` and `1` are not prices. They are not legal cells. `.` and `E` are the cells that cost 1.

The number you return is the cost of a walk, not the number of steps. A longer walk can cost less when it avoids an expensive digit.

## Contract

```python
def guided_route(plan: list[str]) -> int | None:
```

```javascript
export function guidedRoute(plan) {}
```

Return the minimum cost among walks from `S` to `E`. Return `None` when no walk exists.

Raise `ValueError` when the plan has no rows, a row is empty, or the rows have different lengths. Raise it when a cell is outside the alphabet `.`, `#`, `S`, `E`, and the digits `2` through `9`. Raise it when the plan does not contain exactly one `S` and exactly one `E`.

Do not change `plan`.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

Use the Manhattan distance to guide the search. Between two cells, that distance is the absolute difference of their rows plus the absolute difference of their columns. It counts cells, not entry costs. The tests read `solution.py` and `solution.js`. Each file must contain the text `abs(`.

The distance is only a guide. Return the true minimum cost.

## Examples

```text
S . 9
. 2 E
```

```python
guided_route(["S.9", ".2E"]) == 4
```

One walk goes down, right, right. The entries cost 1, then 2, then 1. The total is 4. The walk across the top and then down enters `.`, then `9`, then `E`. That costs 11.

```text
S . 9 E
. . . .
```

```python
guided_route(["S.9E", "...."]) == 5
```

The straight top walk costs 11. The cheaper walk steps down, crosses the bottom row, and steps up into `E`. Five entries cost 1 each.

```text
S 9 9 E
. . . .
```

```python
guided_route(["S99E", "...."]) == 5
```

The top walk enters `9`, `9`, and `E`, which costs 19. The longer walk around the bottom still costs 5.

```text
S 9
. E
```

```python
guided_route(["S9", ".E"]) == 2
```

Down, then right, costs 1 plus 1. Right, then down, enters `9` and costs 10.

```python
guided_route(["SE"]) == 1
guided_route(["S", "E"]) == 1
guided_route(["S2E"]) == 3
guided_route(["S#E"]) is None
```

`SE` is one step to the right. `S` above `E` is one step down. `S2E` enters `2` and then `E`. `S#E` has a wall between the start and the exit.

These plans raise: `[]`, `[""]`, `["S.", "E"]`, `["SX"]`, `["SS"]`, `["EE"]`, `[".."]`, `["SEE"]`, `["S1E"]`, and `["S0E"]`. `1` and `0` are outside the alphabet. `SEE` has two exits. `S.` and `E` are rows of different lengths.

## Constraints

- Up to a few hundred cells on a side.
- Use Manhattan distance to guide the search. You must still return the true minimum cost.
- A heap from the standard library is fine.
- Manhattan distance is the absolute row difference plus the absolute column difference. Both source checks require `abs(`.

## In the interview

If some tiles cost zero to enter, would your estimate still guarantee the cheapest result? Justify your answer with a small plan.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 85
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
