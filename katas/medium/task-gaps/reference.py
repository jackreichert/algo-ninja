from collections import Counter


def task_gaps(tasks: list[str], gap: int) -> int:
    # The busiest letters set the frame. Extra tasks only fill idle slots.
    if not tasks:
        return 0
    counts = Counter(tasks)
    hottest = max(counts.values())
    ties = sum(1 for value in counts.values() if value == hottest)
    return max(len(tasks), (hottest - 1) * (gap + 1) + ties)
