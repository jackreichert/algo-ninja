def contains_subsequence(values: list[int], sequence: list[int]) -> bool:
    wanted = 0
    for value in values:
        if wanted < len(sequence) and value == sequence[wanted]:
            wanted += 1
    return wanted == len(sequence)
