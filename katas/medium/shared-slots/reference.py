def shared_slots(left: list[list[int]], right: list[list[int]]) -> list[list[int]]:
    # Closed overlap: a shared endpoint is a one-point intersection.
    i = 0
    j = 0
    out = []
    while i < len(left) and j < len(right):
        start = max(left[i][0], right[j][0])
        end = min(left[i][1], right[j][1])
        if start <= end:
            out.append([start, end])
        if left[i][1] < right[j][1]:
            i += 1
        elif right[j][1] < left[i][1]:
            j += 1
        else:
            i += 1
            j += 1
    return out
