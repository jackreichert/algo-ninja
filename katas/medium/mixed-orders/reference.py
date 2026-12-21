def mixed_orders(values: list[int]) -> list[list[int]]:
    # Sort a copy so equal values sit together and the lists come out in order.
    items = sorted(values)
    used = [False] * len(items)
    built: list[list[int]] = []
    path: list[int] = []

    def walk() -> None:
        if len(path) == len(items):
            built.append(path.copy())
            return
        for index, value in enumerate(items):
            if used[index]:
                continue
            if index > 0 and value == items[index - 1] and not used[index - 1]:
                continue
            used[index] = True
            path.append(value)
            walk()
            path.pop()
            used[index] = False

    walk()
    return built
