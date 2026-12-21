def meeting_free(intervals: list[list[int]]) -> bool:
    # Sorted by start, a shared endpoint is start <= previous end.
    ordered = sorted(intervals)
    previous = None
    for start, end in ordered:
        if previous is not None and start <= previous:
            return False
        previous = end
    return True
