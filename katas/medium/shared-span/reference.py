def shared_span(left: str, right: str) -> int:
    # A match extends the diagonal. A mismatch starts the span over at 0.
    if not left or not right:
        return 0
    best = 0
    previous = [0] * (len(right) + 1)
    for char in left:
        current = [0] * (len(right) + 1)
        for index, other in enumerate(right):
            if char == other:
                current[index + 1] = previous[index] + 1
                if current[index + 1] > best:
                    best = current[index + 1]
        previous = current
    return best
