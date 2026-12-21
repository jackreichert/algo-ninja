# Cheapest route

Return the lowest total toll of a route from `start` to `end`.

## What a route is

Towns are numbered `0` through `towns - 1`. A road is three integers, `[from, to, toll]`. It runs only from `from` to `to`. The opposite direction is a different road, and it exists only when the list says so.

A toll is the cost of using that road. It is zero or more. A toll of zero is free. A negative toll is not allowed.

A route is a sequence of roads. The next road starts at the town where the previous road ended. The total is the sum of the tolls. You want the lowest total, not the route itself.

Several roads may run from the same town to the same next town. The cheaper one can be used. The expensive one does not erase it.

A road may also point back to a town already reached. Every toll is zero or more, so a circle cannot make the total smaller than a route that does not repeat. Riding a circle forever is not a lowest total.

## Contract

```python
def cheapest_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
```

```javascript
export function cheapestRoute(towns, roads, start, end) {}
```

Return `0` when `start == end`. You are already there. No road is required.

Return `None` when no route reaches `end`.

Raise `ValueError` when `towns < 1`. Raise it when `start`, `end`, or any town on a road is outside `0` through `towns - 1`. Raise it when a road is not three integers. A string of digits is not an integer. A negative toll raises, even on a road from a town to itself, and even when `start == end`. Check the roads in that case. Do not return `0` for a negative toll.

Leave `roads` unchanged. Do not reorder the caller's list or rewrite a toll.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```text
(0) --1--> (1) --6--> (3)
(0) --4--> (2) --2--> (3)
(1) --1--> (2)
```

Towns are in parentheses. The number on an arrow is the toll.

```python
roads = [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]]
cheapest_route(4, roads, 0, 3) == 4
cheapest_route(4, roads, 3, 3) == 0
cheapest_route(4, roads, 3, 0) is None
```

From `0` to `3`, the route `0-1-2-3` costs `1 + 1 + 2 = 4`. The route `0-1-3` costs `1 + 6 = 7`. The route `0-2-3` costs `4 + 2 = 6`. There is no road back from `3` to `0`.

```python
cheapest_route(3, [[0, 1, 0], [1, 2, 0]], 0, 2) == 0
cheapest_route(2, [[0, 1, 5], [0, 1, 2]], 0, 1) == 2
cheapest_route(2, [[0, 1, 3]], 1, 0) is None
cheapest_route(3, [[0, 1, 9], [0, 1, 0], [1, 0, 0], [1, 2, 2]], 0, 2) == 2
```

Two roads run from `0` to `1`, with tolls `5` and `2`. The lowest total is `2`.

In the last call, one road from `0` to `1` costs `9`, and another costs `0`. The road from `1` to `2` costs `2`. The road from `1` back to `0` costs `0`. The lowest total is `2`. Looping between `0` and `1` does not lower it.

These calls raise:

```python
cheapest_route(0, [], 0, 0)
cheapest_route(2, [[0, 1, -1]], 0, 1)
cheapest_route(1, [[0, 0, -1]], 0, 0)
cheapest_route(2, [[0, 2, 1]], 0, 1)
cheapest_route(2, [[0, 1]], 0, 1)
cheapest_route(1, [[0, 0, "1"]], 0, 0)
```

Town `2` is not a town when `towns` is `2`. A road with two numbers is not three integers. The string `"1"` is not an integer toll.

## Constraints

- Up to a few hundred towns and a few thousand roads.
- Standard library data structures are allowed.

## In the interview

How would you return a cheapest route that uses the fewest roads among all routes tied for lowest cost?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 83
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
