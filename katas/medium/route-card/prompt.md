# Route card

A clerk follows a card of moves. Each move names the lane you are in, one mark you can see, and the lane you enter. The marks arrive as one string. Accept the string when you finish in a lane the card names.

## Contract

```python
def route_card(
    start: str,
    accept: list[str],
    moves: list[tuple[str, str, str]],
    marks: str,
) -> bool:
```

```javascript
export function routeCard(start, accept, moves, marks) {}
```

You begin in `start`. Read `marks` one Unicode code point at a time. A move is `(lane, mark, next)`. When the current lane and the code point match a move, enter `next`.

Return `True` when the lane after the last mark is in `accept`. Return `False` when the current lane has no move for that mark.

An empty `marks` performs no moves. The result is whether `start` is in `accept`. An empty `accept` accepts nothing.

The same lane and mark may be listed twice only when both rows name the same next lane. Those rows are one move. Two rows with the same lane and mark and different next lanes make the card unusable.

Raise `ValueError` before reading the marks when any of the following is true. A bad row raises even if the marks would never use it.

- `start` is not a non-empty string.
- `accept` is not a list of non-empty strings.
- `moves` is not a list, or `marks` is not a string.
- A move is not a tuple of three strings.
- A lane or a next lane is empty.
- A mark is not one Unicode code point.
- Two moves share a lane and a mark and disagree on the next lane.

Leave `accept` and `moves` unchanged.

In JavaScript, each move is an array of three strings. Throw `Error` for `ValueError`.

## Examples

```python
route_card("in", ["out"], [("in", "a", "mid"), ("mid", "b", "out")], "ab") is True
route_card("in", ["out"], [("in", "a", "mid"), ("mid", "b", "out")], "a") is False
route_card("in", ["in"], [], "") is True
route_card("in", ["out"], [], "") is False
route_card("in", ["out"], [("in", "a", "out")], "b") is False
route_card("in", ["out"], [("in", "a", "out"), ("in", "a", "out")], "a") is True
route_card("in", ["out"], [("in", "😀", "out")], "😀") is True
```

`route_card("in", ["out"], [("in", "a", "out"), ("in", "a", "mid")], "a")` raises `ValueError`. The two rows disagree, so the card is unusable before the mark is read.

In `"ab"`, `a` leaves `in` for `mid`, and `b` leaves `mid` for `out`. The finish is accepted. `"a"` stops in `mid`, which is not accepted.

## Constraints

- Up to a few thousand moves, and up to a few hundred thousand marks.
- Aim for one pass over the moves, then one pass over the marks.

## In the interview

The caller also wants the lane you finished in, and `None` when a mark has no move. What do you return for an empty mark string?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test route-card
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
