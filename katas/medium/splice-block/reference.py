def splice_block(blocks: list[tuple[int, int]], block: tuple[int, int]) -> list[tuple[int, int]]:
    start, end = block
    if end < start or any(right < left for left, right in blocks):
        raise ValueError("bad block")
    merged: list[tuple[int, int]] = []
    index = 0
    while index < len(blocks) and blocks[index][1] < start:
        merged.append(blocks[index])
        index += 1
    while index < len(blocks) and blocks[index][0] <= end:
        # A touch (start == previous end) is the same stretch, so fold it in.
        start = min(start, blocks[index][0])
        end = max(end, blocks[index][1])
        index += 1
    merged.append((start, end))
    merged.extend(blocks[index:])
    return merged
