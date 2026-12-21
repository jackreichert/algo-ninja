# Fleet time

Cars drive toward `target` on a one-lane road. Car `i` starts at `position[i]` and drives at `speed[i]`. A faster car that would arrive sooner than the car ahead catches up and then must match that car's speed. Cars that arrive together are one fleet. Return how many fleets reach the target.

The result is a count of fleets, not a list of arrival times. A car alone is one fleet. Leave `position` and `speed` unchanged.

## Contract

```python
def fleet_time(target: int, position: list[int], speed: list[int]) -> int:
```

```javascript
export function fleetTime(target, position, speed) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
fleet_time(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]) == 3
fleet_time(10, [3], [3]) == 1
fleet_time(10, [6, 8], [3, 2]) == 2
```

The car at 10 needs 1 hour. The car at 8 also needs 1 hour, so it joins that fleet. The car at 5 needs 7 hours and starts a slower fleet. The car at 3 would like to arrive sooner than that, so it is stuck behind it. The car at 0 needs 12 hours and is a third fleet. One car is one fleet. At target 10, the car at 8 takes 1 hour and the car at 6 takes longer, so the rear car never catches up. That is two fleets, not one.

## Constraints

- Positions are distinct and strictly closer than `target`. Speeds are positive.
- A car joins the fleet ahead when its own arrival time is less than or equal to that fleet's time.
- Compare arrival times exactly. In JavaScript, multiply the time fractions with bigint so a large target keeps two different arrivals apart. The fleet count stays a number.

## In the interview

Sorting the cars from the one nearest the target backward turns the road into a stack of fleets. When does the next car fail to pop the fleet ahead?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 170
```
