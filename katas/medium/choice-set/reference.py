def choice_set(values: list[int]) -> list[list[int]]:
    nums = sorted(values)
    found: list[list[int]] = []
    path: list[int] = []

    def walk(start: int) -> None:
        found.append(path.copy())
        for index in range(start, len(nums)):
            if index > start and nums[index] == nums[index - 1]:
                continue
            path.append(nums[index])
            walk(index + 1)
            path.pop()

    walk(0)
    return found
