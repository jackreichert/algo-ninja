def min_arrows(balloons: list[list[int]]) -> int:
    # Shoot at the current end. A later start past that end needs a new arrow.
    if not balloons:
        return 0
    ordered = sorted(balloons, key=lambda span: (span[1], span[0]))
    arrows = 1
    end = ordered[0][1]
    for start, stop in ordered[1:]:
        if start <= end:
            continue
        arrows += 1
        end = stop
    return arrows
