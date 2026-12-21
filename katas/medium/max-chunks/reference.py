def max_chunks(values: list[int]) -> int:
    # The prefix is a whole chunk once its max equals its last index.
    seen = -1
    count = 0
    for index, value in enumerate(values):
        seen = max(seen, value)
        if seen == index:
            count += 1
    return count
