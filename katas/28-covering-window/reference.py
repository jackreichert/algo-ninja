def covering_window(label: str, need: str) -> str:
    if need == "":
        return ""
    required: dict[str, int] = {}
    for char in need:
        required[char] = required.get(char, 0) + 1
    have: dict[str, int] = {}
    formed = 0
    best: str | None = None
    left = 0
    for right, char in enumerate(label):
        if char in required:
            have[char] = have.get(char, 0) + 1
            if have[char] == required[char]:
                formed += 1
        while formed == len(required) and left <= right:
            window = label[left : right + 1]
            # Keep the first window of this length. A later one of equal length is not leftmost.
            if best is None or len(window) < len(best):
                best = window
            drop = label[left]
            if drop in required:
                if have[drop] == required[drop]:
                    formed -= 1
                have[drop] -= 1
            left += 1
    return "" if best is None else best
