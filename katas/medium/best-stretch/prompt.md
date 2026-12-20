# Best stretch

Find the largest sum of any nonempty stretch of consecutive elements in `values`.

## Contract

```python
def best_stretch(values: list[int]) -> int:
```

```javascript
export function bestStretch(values) {}
```

Return the sum alone. The stretch can contain one element or the entire list. You cannot skip values within a stretch.

For an empty list, raise `ValueError` in Python or throw `Error` in JavaScript.

## Examples

```python
best_stretch([1, -2, 3, 4, -1]) == 7
best_stretch([-2, -1, -3]) == -1
best_stretch([4]) == 4
best_stretch([5, -1, 2]) == 6
```

In the last example, `5 - 1 + 2 = 6`. Skipping the `-1` would give 7, but the two remaining values are not consecutive.

## Constraints

- `1 <= len(values) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Suppose you also need the inclusive start and end indices. Break ties by shortest stretch, then earliest start. How would you handle `[0, 3, -3, 3]`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 07
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
