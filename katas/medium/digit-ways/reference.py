def digit_ways(digits: str) -> int:
    # A zero cannot start a letter. A pair counts only when it is 10 through 26.
    if digits == "":
        return 1
    ways = [0] * (len(digits) + 1)
    ways[-1] = 1
    for index in range(len(digits) - 1, -1, -1):
        if digits[index] == "0":
            continue
        ways[index] = ways[index + 1]
        if index + 1 < len(digits) and int(digits[index : index + 2]) <= 26:
            ways[index] += ways[index + 2]
    return ways[0]
