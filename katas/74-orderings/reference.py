def orderings(values: list[int]) -> list[list[int]]:
    if len(values) != len(set(values)):
        raise ValueError("values must be distinct")
    result: list[list[int]] = []
    used = [False] * len(values)
    path: list[int] = []

    def walk() -> None:
        if len(path) == len(values):
            result.append(path.copy())
            return
        for index, value in enumerate(values):
            if used[index]:
                continue
            used[index] = True
            path.append(value)
            walk()
            path.pop()
            used[index] = False

    walk()
    return result
