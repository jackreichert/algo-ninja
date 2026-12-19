# Best stretch

A stretch is a contiguous run of the list. Find the largest sum of any non-empty stretch.

## Contract

```python
def best_stretch(values: list[int]) -> int:
```

```javascript
export function bestStretch(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The stretch must contain at least one value. If every value is negative, the answer is the largest value.

Raise `ValueError` when `values` is empty.

## Examples

```python
best_stretch([1, -2, 3, 4, -1]) == 7
best_stretch([-2, -1, -3]) == -1
best_stretch([4]) == 4
best_stretch([5, -1, 2]) == 6
```

`3 + 4` is 7. `5 + -1 + 2` is 6, which beats 5 and beats 2.

## Constraints

- `1 <= len(values) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Return the start and end of the best stretch as well as its sum. Prefer the shortest stretch on ties. How does a running sum of zero affect your choice on `[0, 3, -3, 3]`?

```bash
uv run dojo test 07
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
