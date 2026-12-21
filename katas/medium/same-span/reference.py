def same_span(text: str) -> list[int]:
    size = len(text)
    if size == 0:
        return []
    span = [0] * size
    left = 0
    right = 0
    for index in range(1, size):
        if index < right:
            span[index] = min(right - index, span[index - left])
        while index + span[index] < size and text[span[index]] == text[index + span[index]]:
            span[index] += 1
        if index + span[index] > right:
            left = index
            right = index + span[index]
    return span
