import bisect


def rising_run(values: list[int]) -> int:
    tails: list[int] = []
    for value in values:
        # bisect_left keeps the run strict. An equal tail is replaced, not extended.
        index = bisect.bisect_left(tails, value)
        if index == len(tails):
            tails.append(value)
        else:
            tails[index] = value
    return len(tails)
