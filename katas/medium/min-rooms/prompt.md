# Minimum rooms

Return the fewest rooms needed to host every meeting. A room can hold only one meeting at a time.

## Contract

```python
def min_rooms(meetings: list[tuple[int, int]]) -> int:
```

```javascript
export function minRooms(meetings) {}
```

Meetings may arrive in any order. Each pair describes a half-open interval `[start, end)`. A room freed at time `t` is available to another meeting starting at `t`.

A zero-length meeting needs a free room at its start and releases it immediately. Several such meetings at the same time can share one room, even with a longer meeting starting then. A meeting already in progress still occupies its room.

Return `0` for an empty list. Raise `ValueError` if any meeting has `end < start`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
min_rooms([(0, 30), (5, 10), (15, 20)]) == 2
min_rooms([(1, 2), (2, 3)]) == 1
min_rooms([(1, 5), (2, 6), (3, 7)]) == 3
min_rooms([]) == 0
```

In the first example, the two short meetings can share a room. In `[(0, 5), (2, 2), (2, 2)]`, both brief meetings can use the same second room.

## Constraints

- `0 <= len(meetings) <= 10_000`
- Starts and ends are integers and may be negative.
- Aim for O(n log n) time.

## In the interview

How would you return a room number for each meeting in input order? What makes an assignment valid when several meetings begin together?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 65
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
