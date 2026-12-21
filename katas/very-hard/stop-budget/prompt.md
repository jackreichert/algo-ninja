# Stop budget

`flights` are `[src, dst, price]` on `cities` numbered from 0. Return the cheapest price from `start` to `end` using at most `stops` intermediate cities. Cheapest route, kata 83, has no stop limit.
A direct flight uses zero intermediate cities. The same city as start and end costs 0, with no flight. Prices are nonnegative. Return `None` when no route fits the stop limit.

## Contract

```python
def stop_budget(cities: int, flights: list[list[int]], start: int, end: int, stops: int) -> int | None:
```

```javascript
export function stopBudget(cities, flights, start, end, stops) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]]
stop_budget(4, flights, 0, 3, 1) == 700
stop_budget(4, flights, 0, 3, 0) is None
```

With one stop, `0 → 1 → 3` costs 700. The cheaper `0 → 1 → 2 → 3` costs 400 and uses two intermediate cities, so it is illegal at that limit. Zero stops finds no direct flight, so the answer is `None`.

## Constraints

- Up to a few hundred cities and a few thousand flights.
- Prices are nonnegative integers. `stops` is at least 0.
- Do not change `flights`. Return `None` when the end is unreachable within the limit.

## In the interview

Cheapest route can relax edges until nothing improves. Why must each round of a stop limit read the previous round's prices, not the prices you just wrote?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 127
```
