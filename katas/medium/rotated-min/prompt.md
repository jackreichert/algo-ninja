# Rotated minimum

A sorted list of unique values was rotated. Some suffix was cut from the end and placed at the front. Return the minimum value.

This is not rotated search. Rotated search, kata 30, finds a target. This finds the minimum. If the list was not rotated, the minimum is the first value. Return the value, not its index.

## Contract

```python
def rotated_min(values: list[int]) -> int:
```

```javascript
export function rotatedMin(values) {}
```

## Examples

```python
rotated_min([3, 4, 5, 1, 2]) == 1
rotated_min([2, 1]) == 1
rotated_min([1]) == 1
rotated_min([1, 2, 3]) == 1
```

`[1, 2, 3]` was never rotated, so the minimum is the first value. `[2, 1]` was rotated once, and the minimum is the last value.

## Constraints

- Leave the input data unchanged.
- Values are unique and were sorted ascending before the rotation.
- The list has at least one value.
- Aim for a logarithmic search, not a full scan.

## In the interview

Could you keep the same worst-case time bound if the list allowed duplicates?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 93
```
