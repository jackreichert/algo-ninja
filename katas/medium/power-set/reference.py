def power_set(values: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    subset: list[int] = []

    def walk(index: int) -> None:
        if index == len(values):
            result.append(subset.copy())
            return
        subset.append(values[index])
        walk(index + 1)
        subset.pop()
        walk(index + 1)

    walk(0)
    return result
