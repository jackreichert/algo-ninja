# Guided route

A floor plan has one start, one exit, walls, and costly tiles. Return the cheapest walk from the start to the exit. Guide the search with the Manhattan distance, and still return the true cheapest cost.

## Contract

```python
def guided_route(plan: list[str]) -> int | None:
```

```javascript
export function guidedRoute(plan) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Each string is a row.

- `.` is open. Entering it costs 1.
- `2` through `9` cost that digit to enter.
- `#` is a wall.
- `S` is the start. There is one. You begin there, and the cost so far is 0. Do not step onto `S` again.
- `E` is the exit. There is one. Entering it costs 1.

Steps are up, down, left, and right. The Manhattan distance is the rows apart plus the columns apart. Use it as the estimate of the remaining cost. Every legal step costs at least 1, so that estimate does not run high.

Return `None` when no walk exists.

Raise `ValueError` when the plan is empty, a row is empty, rows have different lengths, a cell is outside that alphabet, or the plan does not contain exactly one `S` and exactly one `E`.

Do not change `plan`.

## Examples

```text
S.9
.2E
```

The cheap walk goes down, right, right. The costs are 1, then 2, then 1. The total is 4. The top walk, right, right, down, costs 11.

```text
S.9E
....
```

The cheapest cost is 5. The straight top walk costs 11.

`SE` costs 1. `S#E` has no walk. `S2E` costs 3.

## Constraints

- Up to a few hundred cells on a side.
- The heap key is the cost so far plus the Manhattan distance to the exit.
- A heap from the standard library is fine.

## In the interview

Suppose a new tile costs zero to enter. Give a small plan where Manhattan distance overestimates the remaining cost. What estimate would still guarantee a cheapest route?

```bash
uv run dojo test 85
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
