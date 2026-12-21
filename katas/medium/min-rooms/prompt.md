# Minimum rooms

Return the fewest rooms that can host every meeting. A room holds one meeting at a time.

## What a meeting occupies

Meetings may be listed in any order. The list order is not the order they happen. A meeting listed later can start earlier.

Each meeting is a half-open interval `[start, end)`. It occupies a room from `start` up to but not including `end`. A room freed at time `t` is free for a meeting that starts at `t`. Two meetings that only touch at an endpoint do not overlap. `[(1, 2), (2, 3)]` needs one room.

A meeting already in progress at time `t` still holds its room. "In progress" means it started before `t` and its end is still after `t`.

A zero-length meeting is `[t, t)`. It needs a free room at `t` and releases that room at the same instant. Every zero-length meeting at the same `t` can share one room. A longer meeting that starts at that same `t` can use that room too. A longer meeting that started earlier and is still going cannot. It already holds a different room.

Same start time does not, by itself, let longer meetings share. Three meetings that all cover the same instant need three rooms when none of them is zero-length.

The result is the number of rooms, not an assignment of meetings to rooms. It is not one room per meeting unless the meetings really all overlap.

Starts and ends are integers and may be negative. `end < start` is not a meeting. `end == start` is a zero-length meeting, and it is valid.

## Contract

```python
def min_rooms(meetings: list[tuple[int, int]]) -> int:
```

```javascript
export function minRooms(meetings) {}
```

Return the fewest rooms. Return `0` for an empty list.

Raise `ValueError` when any meeting has `end < start`.

In JavaScript, meetings arrive as arrays of two numbers. Throw `Error` for `ValueError`.

## Examples

```python
min_rooms([(0, 30), (5, 10), (15, 20)]) == 2
min_rooms([(1, 2), (2, 3)]) == 1
min_rooms([(1, 5), (2, 6), (3, 7)]) == 3
min_rooms([]) == 0
```

The long meeting covers time 0 through 30, not including 30. The two short meetings do not overlap each other: one ends at 10, the other starts at 15. They share a second room. The long meeting holds the first room the whole time. Two rooms, not three.

`[(1, 2), (2, 3)]` touch at 2. The first room is free at 2, so the second meeting uses it.

`[(1, 5), (2, 6), (3, 7)]` all cover time 3. Three rooms.

```python
min_rooms([(2, 3), (1, 10)]) == 2
min_rooms([(7, 10), (2, 4)]) == 1
min_rooms([(-2, 0), (-1, 1), (0, 2)]) == 2
```

`[(2, 3), (1, 10)]` is listed short meeting first. The short one sits inside the long one, so they overlap. Two rooms. The list order does not put them in separate eras.

`[(7, 10), (2, 4)]` do not overlap. One room, even though the later meeting is listed first.

Negative times are ordinary numbers. `[-2, 0)` overlaps `[-1, 1)`. At time 0 the first meeting ends and `[0, 2)` starts, while `[-1, 1)` is still going. Two rooms, not three.

```python
min_rooms([(1, 4), (1, 2), (1, 3)]) == 3
min_rooms([(1, 1), (1, 2)]) == 1
min_rooms([(5, 5)]) == 1
min_rooms([(1, 2), (2, 2), (2, 3)]) == 1
min_rooms([(0, 5), (2, 4), (2, 2), (2, 2)]) == 2
```

Three meetings start at 1, and each has positive length. All three cover time 1. Three rooms. Sharing a start is not enough.

`[(1, 1), (1, 2)]` is a zero-length meeting at 1 and a longer meeting that starts at 1. They share one room. A lone `[(5, 5)]` still needs a room. Zero length is not zero rooms.

`[(1, 2), (2, 2), (2, 3)]` frees the first room at 2. The zero-length meeting and the meeting that starts at 2 share it. One room.

`[(0, 5), (2, 4), (2, 2), (2, 2)]` is the case that separates the rules. `[0, 5)` holds a room through time 2. `[2, 4)` needs a second room. Both `[2, 2)` meetings share that second room with the meeting that starts at 2. They do not share the room that `[0, 5)` already holds. Two rooms, not three and not four.

`min_rooms([(3, 1)])` raises. The end is before the start.

## Constraints

- Leave the input data unchanged.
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
