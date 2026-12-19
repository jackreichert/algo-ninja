# Refund route

Directed roads charge a toll, and a toll may be negative. A negative toll is a refund. Return the cheapest toll from `start` to `end`.

## Contract

```python
def refund_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
```

```javascript
export function refundRoute(towns, roads, start, end) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Towns are numbered `0` through `towns - 1`. Each road is `[from, to, toll]`.

`start == end` costs 0 when no negative cycle can reach `start`. Return `None` when no route exists. Return `None` when a negative cycle is reachable from `start` and can itself reach `end`. The fare along that route is not a number.

Kata 83 assumes every toll is zero or more. This kata does not.

Raise `ValueError` when `towns < 1`, a town id is out of range, a road is not three integers.

Do not change `roads`.

## Examples

```python
refund_route(3, [[0, 1, 4], [0, 2, -2]], 0, 2) == -2
refund_route(3, [[0, 1, 1], [1, 2, -1], [2, 1, -1]], 0, 2) is None
refund_route(1, [], 0, 0) == 0
```

The second web refunds forever around towns 1 and 2, and the goal sits on that loop.

## Constraints

- Up to a few hundred towns and a few thousand roads.
- One pass per town is the shape of the walk.

## In the interview

Kata 83 stops the first time it settles the goal. Why is that stop unsafe after a refund?

```bash
uv run dojo test 84
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
