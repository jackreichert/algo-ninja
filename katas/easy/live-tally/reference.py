def live_tally(events: list[str]) -> int | None:
    # Tick stays live. Sending it back to idle would drop the rest of the stretch.
    moves = {
        ("idle", "arm"): ("live", 0),
        ("live", "drop"): ("idle", 0),
        ("live", "tick"): ("live", 1),
    }
    mode = "idle"
    total = 0
    for event in events:
        step = moves.get((mode, event))
        if step is None:
            return None
        mode, added = step
        total += added
    return total
