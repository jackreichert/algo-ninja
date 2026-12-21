def house_circle(values: list[int]) -> int:
    # The two ends are neighbors, so solve the line without each end.
    if not values:
        return 0
    if len(values) == 1:
        return values[0]

    def line(houses: list[int]) -> int:
        previous = 0
        current = 0
        for house in houses:
            previous, current = current, max(current, previous + house)
        return current

    skip_last = line(values[:-1])
    skip_first = line(values[1:])
    return skip_last if skip_last > skip_first else skip_first
