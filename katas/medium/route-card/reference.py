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
