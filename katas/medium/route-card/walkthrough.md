# Walkthrough: Route card

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The caller hands you the modes, the legal moves, the start, and the accepting lanes. You run the mark string. Finish in an accepting lane, or reject the string. A card that disagrees with itself raises before you read a mark.

### Gotchas

- An empty mark string stays in the start lane. It can still be accepted.
- A missing move rejects the string. A contradictory card raises. Those are different answers.
- The same lane and mark listed twice is legal when both rows name the same next lane.
- A bad row raises even when the marks never reach it.
- One emoji is one mark. In JavaScript, `length` counts UTF-16 units, and that emoji is two units.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Write a branch for each lane you expect to see. The next caller brings a new lane, and the branches are about the wrong card.

### Insight

Check the card first. Build a table from lane, to mark, to next lane. Two rows that share a lane and a mark must agree. Then start in `start` and read one code point at a time. No row for the pair means the string is rejected. After the last mark, the lane is accepted when it is in the accept list.

### Walk `in`, marks `ab`, moves `a` then `b`

- `a` from `in` enters `mid`.
- `b` from `mid` enters `out`.
- `out` is in the accept list. Return true.

Marks `a` stop in `mid`. `mid` is not accepted. Return false.

An empty string on start `in` with accept `["in"]` never looks up a move. `in` is accepted. Return true.

### Cost

- Time: one pass over the moves, then one pass over the marks.
- Memory: one row per distinct lane and mark. The mark string is not copied.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def route_card(
    start: str,
    accept: list[str],
    moves: list[tuple[str, str, str]],
    marks: str,
) -> bool:
    if not isinstance(start, str) or start == "":
        raise ValueError("start")
    if not isinstance(accept, list) or any(_bad_lane(lane) for lane in accept):
        raise ValueError("accept")
    if not isinstance(moves, list) or not isinstance(marks, str):
        raise ValueError("card")
    table: dict[str, dict[str, str]] = {}
    for move in moves:
        lane, mark, nxt = _move(move)
        row = table.setdefault(lane, {})
        if mark in row and row[mark] != nxt:
            # Same lane and mark are one move only when next agrees.
            raise ValueError("conflict")
        row[mark] = nxt
    allowed = set(accept)
    lane = start
    for mark in marks:
        row = table.get(lane)
        if row is None or mark not in row:
            return False
        lane = row[mark]
    return lane in allowed


def _bad_lane(lane: object) -> bool:
    return not isinstance(lane, str) or lane == ""


def _move(move: object) -> tuple[str, str, str]:
    if not isinstance(move, tuple) or len(move) != 3:
        raise ValueError("move")
    lane, mark, nxt = move
    if _bad_lane(lane) or _bad_lane(nxt):
        raise ValueError("lane")
    # len counts code points. One emoji is one mark.
    if not isinstance(mark, str) or len(mark) != 1:
        raise ValueError("mark")
    return lane, mark, nxt
```

This is the same code as `reference.py`.

## Follow-ups

- Return the lane you finished in, and `None` when a mark has no move. An empty string returns the start lane.
- A row can also name an amount to add, the way live tally does. The lane still changes by lookup. The amount rides on that same row.
- A row for "any other mark" applies only after the exact mark misses. Consult that row second.

## Close the interview

"The card is the machine. I reject a card that disagrees with itself, then I look up each mark from the lane I am in. I accept when the last lane is on the list."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
