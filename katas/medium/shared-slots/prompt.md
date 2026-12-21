# Shared slots

`left` and `right` are two lists of closed intervals `[start, end]`. Each list is sorted by start, and the intervals inside one list do not overlap. Return the closed intersections, sorted by start.

Sharing an endpoint counts as overlap. `[1, 2]` and `[2, 3]` intersect at `[2, 2]`. A gap does not. This is not the union of the two lists. An empty side returns an empty list.

## Contract

```python
def shared_slots(left: list[list[int]], right: list[list[int]]) -> list[list[int]]:
```

```javascript
export function sharedSlots(left, right) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
shared_slots([[1, 3], [5, 9]], [[2, 6], [8, 10]]) == [[2, 3], [5, 6], [8, 9]]
```

`[1, 3]` meets `[2, 6]` on `[2, 3]`. `[5, 9]` meets `[2, 6]` on `[5, 6]` and meets `[8, 10]` on `[8, 9]`. The ends are included. A half-open reading would drop the shared point where two intervals only touch, and that is not this contract.

## Constraints

- Both lists are sorted by start and disjoint inside themselves.
- Intervals are closed. `start <= end`.
- Up to `10_000` intervals on each side.
- Leave both lists unchanged.

## In the interview

Both lists are sorted. When the current intervals end at different times, which pointer advances, and why is the other one still useful?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 184
```
