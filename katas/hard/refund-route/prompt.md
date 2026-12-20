# Refund route

Return the lowest total toll from `start` to `end`. A negative toll is a refund, and a route may revisit towns.

## Contract

```python
def refund_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
```

```javascript
export function refundRoute(towns, roads, start, end) {}
```

Towns are numbered `0` through `towns - 1`. Each road `[from, to, toll]` goes only from `from` to `to`. A route costs the sum of its tolls.

Return `None` if there is no route or if the total can be made arbitrarily low. The latter happens when you can reach a cycle with a negative total from `start`, repeat it as often as you like, and still reach `end`.

When `start == end`, return `0` unless a negative cycle is reachable and allows a return to `start`. In that case return `None`.

Raise `ValueError` if `towns < 1`, any town ID (including `start` or `end`) is out of range, or any road is not a triple of integers. Leave `roads` unchanged.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```python
refund_route(3, [[0, 1, 4], [0, 2, -2]], 0, 2) == -2
refund_route(3, [[0, 1, 1], [1, 2, -1], [2, 1, -1]], 0, 2) is None
refund_route(1, [], 0, 0) == 0
```

In the second example, each trip from town 2 to town 1 and back lowers the total by 2. You can finish at town 2 with no lower limit on the fare.

## Constraints

- Up to a few hundred towns and a few thousand roads.
- Aim for O(towns × number of roads) time.

## In the interview

How would you distinguish an unreachable destination from a route with no minimum toll in the return value? Give one example of each.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 84
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
