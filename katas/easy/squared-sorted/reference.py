def squared_sorted(values: list[int]) -> list[int]:
    squares = [0] * len(values)
    lo = 0
    hi = len(values) - 1
    for pos in range(len(values) - 1, -1, -1):
        if abs(values[lo]) >= abs(values[hi]):
            squares[pos] = values[lo] * values[lo]
            lo += 1
        else:
            squares[pos] = values[hi] * values[hi]
            hi -= 1
    return squares
