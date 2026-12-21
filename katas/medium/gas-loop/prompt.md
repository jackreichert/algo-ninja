# Gas loop

Stations sit on a circle. `gas[i]` is the fuel you collect at station `i`. `cost[i]` is the fuel you spend to reach the next station, wrapping after the last. Return the unique start index that completes one clockwise loop. Return `-1` when no start works.

If a start works, it is the only one. You do not have to break a tie. The tank may arrive empty, but it may not go negative on the way to the next station. Leave `gas` and `cost` unchanged.

## Contract

```python
def gas_loop(gas: list[int], cost: list[int]) -> int:
```

```javascript
export function gasLoop(gas, cost) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
gas_loop([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]) == 3
gas_loop([2, 3, 4], [3, 4, 3]) == -1
gas_loop([5], [4]) == 0
gas_loop([1, 1], [1, 1]) == 0
```

Starting at 0 on the first circuit, the tank goes negative before you have gone around. Starting at 3 collects `4` against a cost of `1`, and the rest of the circle stays nonnegative, so the unique start is 3. The second circuit never has enough fuel in total, so the answer is `-1`. One station that can afford its own leg starts at 0. A circle that arrives empty at every step still completes, and the start is 0.

## Constraints

- `gas` and `cost` have the same length. Fuels are nonnegative integers.
- The circuit is clockwise and wraps once.
- When a start exists, it is unique. Otherwise return `-1`.

## In the interview

If the tank dies between stations `a` and `b`, no start inside that stretch can finish the loop. Why is the next candidate the station where the tank first went negative?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 173
```
