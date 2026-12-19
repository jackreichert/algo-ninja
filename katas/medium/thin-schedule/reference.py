def thin_schedule(blocks: list[tuple[int, int]]) -> int:
    if any(end < start for start, end in blocks):
        raise ValueError("bad block")
    ordered = sorted(blocks, key=lambda block: (block[1], block[0]))
    kept = 0
    last_end = None
    for start, end in ordered:
        # A touch counts as a conflict: start == last_end cannot both stay.
        if last_end is not None and start <= last_end:
            continue
        kept += 1
        last_end = end
    return len(blocks) - kept
