# Cheapest route

Return the lowest total toll for a route from `start` to `end` on one-way roads.

## Contract

```python
def cheapest_route(towns: int, roads: list[list[int]], start: int, end: int) -> int | None:
```

```javascript
export function cheapestRoute(towns, roads, start, end) {}
```

Towns are numbered `0` through `towns - 1`. Each road `[from, to, toll]` goes only from `from` to `to`. A route costs the sum of its tolls.

Return `0` if `start == end` and `None` if there is no route.

Raise `ValueError` if `towns < 1`, any town ID (including `start` or `end`) is out of range, or any road is not a triple of integers. Negative tolls also raise `ValueError`. Zero tolls are valid.

Leave `roads` unchanged.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

Consider four towns with roads `[[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]]`. From `0` to `3` the cheapest toll is `4`, along `0-1-2-3`.

The route `0-1-3` costs `1 + 6 = 7`. `0-2-3` costs `6`.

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
