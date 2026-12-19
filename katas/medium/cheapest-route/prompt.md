# Cheapest route

Directed roads charge a toll. Every toll is zero or more. Return the cheapest toll from `start` to `end`.

## Contract

```python
def cheapest_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
```

```javascript
export function cheapestRoute(towns, roads, start, end) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Towns are numbered `0` through `towns - 1`. Each road is `[from, to, toll]`.

`start == end` costs `0`. Return `None` when no route exists.

Raise `ValueError` when `towns < 1`, a town id is out of range, a road is not three integers, or a toll is negative.

A heap from the standard library is fine. You do not have to build the heap class from kata 13.

Do not change `roads`.

## Example

Four towns and roads `[[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]]`. From `0` to `3` the cheapest toll is `4`, along `0-1-2-3`.

The direct hop `1-3` costs `7` from the start. `0-2-3` costs `6`.

## Constraints

- Up to a few hundred towns and a few thousand roads.
- Tolls are never negative. That is why the first time you settle the goal, the toll is final.

## In the interview

A direct road to the destination costs 9. A route through another town costs 2 plus 1. When is it safe to stop searching? Explain how a zero-cost cycle affects your update rule.

```bash
uv run dojo test 83
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
