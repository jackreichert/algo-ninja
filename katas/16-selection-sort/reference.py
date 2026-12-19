def selection_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    for start in range(len(ordered)):
        smallest = start
        for index in range(start + 1, len(ordered)):
            if ordered[index] < ordered[smallest]:
                smallest = index
        ordered[start], ordered[smallest] = ordered[smallest], ordered[start]
    return ordered
