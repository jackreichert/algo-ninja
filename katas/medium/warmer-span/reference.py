def warmer_span(temps: list[int]) -> list[int]:
    answer = [0] * len(temps)
    waiting: list[int] = []
    for index, temp in enumerate(temps):
        # An equal temperature is not warmer.
        while waiting and temps[waiting[-1]] < temp:
            previous = waiting.pop()
            answer[previous] = index - previous
        waiting.append(index)
    return answer
