def needle_scan(haystack: str, needle: str) -> int:
    if needle == "":
        return 0
    border = [0] * len(needle)
    length = 0
    for index in range(1, len(needle)):
        while length and needle[index] != needle[length]:
            length = border[length - 1]
        if needle[index] == needle[length]:
            length += 1
        border[index] = length
    matched = 0
    for index, char in enumerate(haystack):
        while matched and char != needle[matched]:
            # The border is the longest prefix that is also this suffix. Fall back to it, not to zero.
            matched = border[matched - 1]
        if char == needle[matched]:
            matched += 1
        if matched == len(needle):
            return index - matched + 1
    return -1
