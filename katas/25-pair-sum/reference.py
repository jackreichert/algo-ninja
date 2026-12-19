def pair_sum(values: list[int], target: int) -> list[int] | None:
    seen: dict[int, int] = {}
    for index, value in enumerate(values):
        need = target - value
        if need in seen:
            return [seen[need], index]
        if value not in seen:
            seen[value] = index
    return None
