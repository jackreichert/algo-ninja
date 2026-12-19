# Minimum rooms

Meetings are half-open ranges `[start, end)`. A meeting that ends at time `t` frees its room for a meeting that starts at `t`.

Return the smallest number of rooms that can hold every meeting. Meetings cannot share a room while they overlap.

## Contract

```python
def min_rooms(meetings: list[tuple[int, int]]) -> int:
```

```javascript
export function minRooms(meetings) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The input may be unsorted.

Raise `ValueError` when any meeting has `end < start`. A zero-length meeting, `start == end`, ends as soon as it starts. It frees the room for any other meeting that starts at that same time. On its own it still counts as one room.

An empty list returns 0.

## Examples

```python
min_rooms([(0, 30), (5, 10), (15, 20)]) == 2
min_rooms([(1, 2), (2, 3)]) == 1
min_rooms([(1, 5), (2, 6), (3, 7)]) == 3
min_rooms([]) == 0
```

## Constraints

- `0 <= len(meetings) <= 10_000`
- Starts and ends are integers and may be negative.
- Aim for O(n log n) time.

## In the interview

Now return a room number for each meeting in its original input order. What information must survive sorting? Walk through two zero-length meetings during a longer one.

```bash
uv run dojo test 65
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
