def longest_unique_span(log: str) -> int:
    last: dict[str, int] = {}
    start = 0
    best = 0
    for index, char in enumerate(log):
        previous = last.get(char)
        # start is inside the window, so a repeat there moves the window past it.
        if previous is not None and previous >= start:
            start = previous + 1
        last[char] = index
        best = max(best, index - start + 1)
    return best
