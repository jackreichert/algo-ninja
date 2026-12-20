# Guided route

Return the minimum cost of walking from `S` to `E` on a rectangular floor plan.

## Contract

```python
def guided_route(plan: list[str]) -> int | None:
```

```javascript
export function guidedRoute(plan) {}
```

Each string is a row.

- `.` is open. Entering it costs 1.
- `2` through `9` cost that digit to enter.
- `#` is a wall and cannot be entered.
- `S` is the start. You begin there at cost 0. Do not step onto `S` again.
- `E` is the exit. Entering it costs 1.

Steps are up, down, left, and right. Stay inside the plan. Each step costs the price of entering its destination.

Return `None` when no walk exists.

Raise `ValueError` when the plan is empty, a row is empty, rows have different lengths, a cell is outside that alphabet, or the plan does not contain exactly one `S` and exactly one `E`.

Do not change `plan`.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```text
S.9
.2E
```

One route with minimum cost goes down, right, right. The costs are 1, then 2, then 1. The total is 4. The top walk, right, right, down, costs 11.

```text
S.9E
....
```

The cheapest cost is 5. The straight top walk costs 11.

`SE` costs 1. `S#E` returns `None`. `S2E` costs 3.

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
