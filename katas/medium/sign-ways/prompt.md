# Sign ways

Put `+` or `-` on every value in `values`. Count the assignments whose signed sum equals `target`. Every value is used once. You do not drop a value.
Different positions are different assignments even when the numbers match. If `target` is farther than the total, or `total + target` is odd, return 0. The values are positive integers.

## Contract

```python
def sign_ways(values: list[int], target: int) -> int:
```

```javascript
export function signWays(values, target) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
sign_ways([1, 1, 1, 1, 1], 3) == 5
sign_ways([1], 2) == 0
sign_ways([1], 1) == 1
```

Five 1s reach 3 when four are positive and one is negative. There are five choices for which 1 is the negative. A single 1 cannot reach 2. It reaches 1 with a plus and -1 with a minus.

## Constraints

- Up to 40 values. Each value is a positive integer.
- `target` is an integer and may be negative.
- Count assignments. Leave `values` unchanged.

## In the interview

The plus group and the minus group differ by `target` and add to the total. What do you count, and what does an odd `total + target` tell you?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 124
```
