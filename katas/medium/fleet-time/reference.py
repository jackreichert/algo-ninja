def fleet_time(target: int, position: list[int], speed: list[int]) -> int:
    order = sorted(range(len(position)), key=lambda index: -position[index])
    fleets = 0
    lead_num = 0
    lead_den = 1
    for index in order:
        gap = target - position[index]
        pace = speed[index]
        # A car joins the fleet ahead when its arrival time is not strictly later.
        if fleets and gap * lead_den <= lead_num * pace:
            continue
        fleets += 1
        lead_num = gap
        lead_den = pace
    return fleets
