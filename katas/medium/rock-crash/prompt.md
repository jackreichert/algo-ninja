# Rock crash

Each value is a rock. A positive value moves right. A negative value moves left. The magnitude is the size. A crash happens only when a right-mover is somewhere to the left of a left-mover and nothing between them has survived. The larger magnitude survives. Equal magnitudes both vanish. Return the values that remain, in their original order.

Rocks moving the same way never meet. A left-mover that is already to the left of a right-mover is traveling away, so those two do not crash. Leave `rocks` unchanged.

## Contract

```python
def rock_crash(rocks: list[int]) -> list[int]:
```

```javascript
export function rockCrash(rocks) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
rock_crash([5, 10, -5]) == [5, 10]
rock_crash([8, -8]) == []
rock_crash([10, 2, -5]) == [10]
rock_crash([-2, -1, 1, 2]) == [-2, -1, 1, 2]
```

In `[5, 10, -5]`, `-5` meets `10` and loses. It never reaches `5`. In `[8, -8]` the sizes match, so both vanish. In `[10, 2, -5]`, `-5` destroys `2` and then loses to `10`. In `[-2, -1, 1, 2]` every left-mover is already left of every right-mover, so nobody is chasing anyone.

## Constraints

- Values are nonzero integers. Sign is direction. Absolute value is size.
- A crash requires a right-mover to the left of a left-mover.
- Equal sizes destroy both rocks. Order of the survivors stays stable.

## In the interview

Why can a left-moving rock ignore every survivor that is also moving left, and only compare itself with right-movers still on the stack?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 167
```
