# Sign ways

Put `+` or `-` on every value in `values`. Count the assignments whose signed sum equals `target`. Every value is used once. You do not drop a value.
Different positions are different assignments even when the numbers match. Return 0 if no assignment works. The values are positive integers.

## Contract

```python
def sign_ways(values: list[int], target: int) -> int:
```

```javascript
export function signWays(values, target) {}
```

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

How does replacing the target with its negative affect the count? Explain why.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 124
```
