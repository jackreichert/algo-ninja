def edit_span(left: str, right: str) -> int:
    rows = len(left) + 1
    cols = len(right) + 1
    previous = list(range(cols))
    for row in range(1, rows):
        current = [row]
        for col in range(1, cols):
            if left[row - 1] == right[col - 1]:
                # Equal characters cost nothing. Copy the diagonal.
                current.append(previous[col - 1])
            else:
                current.append(1 + min(previous[col], current[col - 1], previous[col - 1]))
        previous = current
    return previous[-1]
