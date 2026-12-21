def ring_greater(values: list[int]) -> list[int | None]:
    size = len(values)
    answer: list[int | None] = [None] * size
    waiting: list[int] = []
    for step in range(size * 2):
        index = step % size
        current = values[index]
        while waiting and values[waiting[-1]] < current:
            answer[waiting.pop()] = current
        if step < size:
            waiting.append(index)
    return answer
