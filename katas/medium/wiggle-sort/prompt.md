# Wiggle sort

Return a rearrangement of `values` where `a0 < a1 > a2 < a3 > ...`. When the length is odd, the list ends on a valley.

Inputs permit a strict wiggle. For a unique answer, every valley must be at most every peak. The valleys must be in nonincreasing order from left to right, and so must the peaks. Leave `values` unchanged.

## Contract

```python
def wiggle_sort(values: list[int]) -> list[int]:
```

```javascript
export function wiggleSort(values) {}
```

## Examples

```python
wiggle_sort([1, 5, 1, 1, 6, 4]) == [1, 6, 1, 5, 1, 4]
wiggle_sort([1, 3, 2, 2, 3, 1]) == [2, 3, 1, 3, 1, 2]
wiggle_sort([1]) == [1]
```

The first answer has three valleys of height 1 and peaks of 6, 5 and 4. In the second answer, a 2 appears as both a valley and a peak, but the equal values are never neighbors.

## Constraints

- `values` may contain duplicates.
- Up to `100_000` integers.
- Return the weave above, not a different wiggle.
- Leave `values` unchanged.

## In the interview

Can two different wiggles be valid inequalities but only one match the requested ordering?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 194
```
