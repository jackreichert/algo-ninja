def calendar_book(slots: list[list[int]]) -> list[bool]:
    # Only accepted slots occupy time. A shared endpoint conflicts.
    accepted = []
    result = []
    for start, end in slots:
        ok = all(end < booked_start or start > booked_end for booked_start, booked_end in accepted)
        result.append(ok)
        if ok:
            accepted.append((start, end))
    return result
