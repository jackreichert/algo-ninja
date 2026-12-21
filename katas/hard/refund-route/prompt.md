# Refund route

Return the lowest total toll from `start` to `end`. A negative toll is a refund. It lowers the sum. A route may revisit towns.

## What a route is

Towns are numbered `0` through `towns - 1`. A road is three integers, `[from, to, toll]`. It runs only from `from` to `to`.

A route is a sequence of roads. The next road starts where the previous road ended. The total is the sum of the tolls. A negative toll subtracts.

A cycle is a route that leaves a town and comes back to it. A road from a town to itself is a cycle of one road. The cycle total is the sum of the tolls on one lap. Once you can reach the cycle, you may ride that lap as many times as you like.

If a cycle total is negative, each extra lap makes the sum lower. When you can reach that cycle from `start` and still reach `end` afterward, there is no lowest total. Any total you name can be beaten by riding the cycle again. Return `None` for that route.

A negative toll on a road that never comes back is an ordinary total. It is not, by itself, a missing minimum.

A negative cycle you cannot reach from `start` does not change the trip. If `end` is also unreachable, return `None` because there is no route.

## Contract

```python
def refund_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
```

```javascript
export function refundRoute(towns, roads, start, end) {}
```

Return the lowest total when a route exists and no reachable negative cycle can still lead to `end`.

Return `None` when there is no route. Return `None` when the total can be driven down without limit.

When `start == end`, return `0` unless a negative cycle is reachable from `start` and can return to `start`. In that case return `None`. You do not need a road to stay where you already are.

Raise `ValueError` when `towns < 1`. Raise it when `start`, `end`, or any town on a road is outside `0` through `towns - 1`. Raise it when a road is not three integers. A negative toll does not raise.

Leave `roads` unchanged.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```text
(0) --4--> (1)
(0) --(-2)--> (2)
```

Towns are in parentheses. The number on an arrow is the toll.

```python
refund_route(3, [[0, 1, 4], [0, 2, -2]], 0, 2) == -2
```

The road from `0` to `2` costs `-2`. The road to town `1` does not continue to town `2`.

```text
(0) --1--> (1) --(-1)--> (2)
           ^               |
           +-----(-1)------+
```

```python
refund_route(3, [[0, 1, 1], [1, 2, -1], [2, 1, -1]], 0, 2) is None
```

One walk from `0` to `2` costs `1 + -1 = 0`. From town `2` you can go to town `1` and back. That lap costs `-2`. You can finish at town `2` after as many laps as you like. There is no lowest fare.

```python
refund_route(3, [[1, 2, -1], [2, 1, -1]], 0, 0) == 0
refund_route(3, [[1, 2, -1], [2, 1, -1]], 0, 2) is None
refund_route(2, [[0, 1, -5]], 0, 1) == -5
refund_route(1, [[0, 0, -1]], 0, 0) is None
refund_route(1, [], 0, 0) == 0
```

Towns `0`, `1`, and `2` are on the map, and the only roads join `1` and `2`. From town `0` you cannot reach that cycle. Staying at `0` costs `0`. Town `2` is unreachable, so that call is `None`. The cycle is not the reason.

A single road with toll `-5` has a lowest total. The total is `-5`. Nothing leads back.

A road from town `0` to itself with toll `-1` is a negative cycle on the start town. You can ride it and still be at `0`. There is no lowest total.

`refund_route(0, [], 0, 0)` raises. `refund_route(2, [[0, 1, 1]], 0, 4)` raises. Town `4` is not a town when `towns` is `2`.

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
