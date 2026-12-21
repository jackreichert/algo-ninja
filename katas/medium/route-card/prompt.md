# Route card

A clerk follows a card of moves. Each move names the lane you are in, one mark you can see, and the lane you enter. The marks arrive as one string. Accept the string when you finish in a lane the card names.

## What the words mean

A lane is a name, not a town number. You are in one lane at a time. You begin in `start`.

A mark is one character of `marks`. A Unicode code point is one character. `😀` is one mark. `ab` is two marks. In JavaScript, the two storage units of an emoji are still one character.

`accept` lists the lane names that count as a finish. A repeated name is still that lane. An empty list accepts nothing.

A move is one row, `(lane, mark, next)`. When the lane you are in and the character you are reading match that row, you enter `next`. `next` may be the same lane. Lane names match exactly. `In` is not `in`.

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

Read `marks` one character at a time. Use a row whose lane equals the current lane and whose mark equals that character. Then the current lane becomes `next`.

Return `True` when the lane after the last mark is in `accept`. Return `False` when the current lane has no row for that mark. A missing row is not an error. Do not skip the mark.

An empty `marks` performs no moves. The result is whether `start` is in `accept`.

The same lane and mark may be listed twice only when both rows name the same next lane. Those rows are one move. Two rows with the same lane and mark and different next lanes make the card unusable.

Raise `ValueError` before reading the marks when any of the following is true. A bad row raises even if the marks would never use it.

- `start` is not a non-empty string.
- `accept` is not a list of non-empty strings. One string is not a list.
- `moves` is not a list, or `marks` is not a string. In JavaScript, `null` is not a list of moves.
- A move is not three strings. In Python it must be a tuple. A list of three strings is not a tuple. In JavaScript it must be an array of three strings. A move that is one string is not three strings.
- A lane or a next lane is empty.
- A mark is not one Unicode code point. `""`, `"ab"`, and `"😀😀"` are not one mark.
- Two moves share a lane and a mark and disagree on the next lane.

Leave `accept` and `moves` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```text
in --a--> mid --b--> out
```

```python
route_card("in", ["out"], [("in", "a", "mid"), ("mid", "b", "out")], "ab") is True
route_card("in", ["out"], [("in", "a", "mid"), ("mid", "b", "out")], "a") is False
route_card("in", ["in"], [], "") is True
route_card("in", ["out"], [], "") is False
route_card("in", ["out"], [("in", "a", "out")], "b") is False
route_card("in", ["out"], [("in", "a", "out"), ("in", "a", "out")], "a") is True
route_card("in", ["out"], [("in", "😀", "out")], "😀") is True
```

In `"ab"`, `a` leaves `in` for `mid`, and `b` leaves `mid` for `out`. The finish is accepted. `"a"` stops in `mid`, which is not accepted. `"b"` from `in` has no row, so the result is false.

An empty mark string stays in `in`. That start is accepted only when `accept` contains `"in"`.

Two copies of the row `("in", "a", "out")` are one move. The emoji is one character, so that row matches `"😀"`.

```python
route_card("in", ["in"], [("in", "a", "in")], "aaa") is True
route_card("in", ["in"], [("in", "a", "out")], "a") is False
route_card("in", ["out"], [("in", "a", "mid")], "ab") is False
route_card("in", [], [("in", "a", "in")], "") is False
route_card("in", ["out", "out"], [("in", "a", "out")], "a") is True
route_card("In", ["out"], [("in", "a", "out")], "a") is False
route_card("in", ["out"], [("in", "a", "mid"), ("mid", "😀", "near"), ("near", "b", "out")], "a😀b") is True
```

`"aaa"` uses a row that stays in `in`. Three marks still finish in an accepted lane. The next call leaves `in` for `out`, and `out` is not in `accept`.

`"ab"` on a card whose only row reads `a` is false at `b`. It does not raise. An empty `accept` rejects a finish even when the mark string is empty. Listing `"out"` twice still accepts `out`. Starting in `"In"` does not match a row for lane `"in"`.

`route_card("in", ["out"], [("in", "a", "out"), ("in", "a", "mid")], "a")` raises. The two rows disagree, so the card is unusable before the mark is read.

This also raises, even though `"a"` would only use the first row:

```python
route_card(
    "in",
    ["out"],
    [("in", "a", "out"), ("mid", "b", "out"), ("mid", "b", "gone")],
    "a",
)
```

These raise before the marks are read: an empty `start`, an empty name in `accept`, a mark of `"ab"`, `""`, or `"😀😀"`, an empty lane, an empty next lane, `accept` given as one string, and `moves` given as a non-list. In Python a move written as a list raises. In JavaScript a move written as one string, and `moves` given as `null`, both raise.

## Constraints

- Up to a few thousand moves, and up to a few hundred thousand marks.
- Aim for one pass over the moves, then one pass over the marks.

## In the interview

The caller also wants the lane you finished in, and `None` when a mark has no move. What do you return for an empty mark string?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 89
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
