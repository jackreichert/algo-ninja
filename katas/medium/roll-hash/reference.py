def roll_hash(haystack: str, needle: str) -> list[int]:
    if needle == "" or len(needle) > len(haystack):
        return []
    base = 256
    mod = 1_000_000_007
    width = len(needle)
    high = pow(base, width - 1, mod)
    needle_hash = 0
    window = 0
    for index in range(width):
        needle_hash = (needle_hash * base + ord(needle[index])) % mod
        window = (window * base + ord(haystack[index])) % mod
    starts: list[int] = []
    if window == needle_hash and haystack[:width] == needle:
        starts.append(0)
    for index in range(width, len(haystack)):
        window = (window - ord(haystack[index - width]) * high) % mod
        window = (window * base + ord(haystack[index])) % mod
        start = index - width + 1
        if window == needle_hash and haystack[start : start + width] == needle:
            starts.append(start)
    return starts
