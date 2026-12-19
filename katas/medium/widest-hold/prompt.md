# Widest hold

Two walls stand on a line. The hold between a pair is the shorter wall times the distance between them. Return the largest hold.

## Contract

```python
def widest_hold(heights: list[int]) -> int:
```

```javascript
export function widestHold(heights) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

A height is zero or more. Raise `ValueError` when a height is negative.

Fewer than two walls holds nothing. The distance is the index gap, not the count of walls between them.

## Examples

```python
widest_hold([1, 3, 2, 5, 4]) == 9
widest_hold([2, 1, 2]) == 4
widest_hold([5]) == 0
```

The 9 is the wall of height 3 and the wall of height 4, three steps apart. The shorter wall is 3.

## Constraints

- `0 <= len(heights) <= 100_000`
- Aim for one pass from both ends and O(1) extra memory.

## In the interview

Both end walls are height 4, and a wall of height 9 sits between them. Why can you discard an end without missing the best hold?

```bash
uv run dojo test 04
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
