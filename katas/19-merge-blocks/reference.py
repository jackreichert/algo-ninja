def merge_blocks(blocks: list[tuple[int, int]]) -> list[tuple[int, int]]:
    for start, end in blocks:
        if end < start:
            raise ValueError("end before start")
    ordered = sorted(blocks)
    merged: list[tuple[int, int]] = []
    for start, end in ordered:
        # Touching blocks share an endpoint and stay one block.
        if not merged or start > merged[-1][1]:
            merged.append((start, end))
        else:
            prev_start, prev_end = merged[-1]
            merged[-1] = (prev_start, max(prev_end, end))
    return merged
