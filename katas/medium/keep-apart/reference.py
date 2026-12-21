def keep_apart(text: str) -> list[int]:
    last = {mark: index for index, mark in enumerate(text)}
    parts: list[int] = []
    start = 0
    end = 0
    for index, mark in enumerate(text):
        if last[mark] > end:
            end = last[mark]
        if index == end:
            parts.append(end - start + 1)
            start = index + 1
    return parts
