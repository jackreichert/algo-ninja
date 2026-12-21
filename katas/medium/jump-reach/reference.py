def jump_reach(jumps: list[int]) -> bool:
    # Carry the farthest index you can stand on. Past that, the end is gone.
    if not jumps:
        return False
    farthest = 0
    last = len(jumps) - 1
    for index, leap in enumerate(jumps):
        if index > farthest:
            return False
        reach = index + leap
        if reach > farthest:
            farthest = reach
        if farthest >= last:
            return True
    return True
