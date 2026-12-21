def long_palindrome(text: str) -> str:
    # Expand every center and keep the first slice that sets a new maximum length.
    if not text:
        return ""
    start = 0
    best = 1
    length = len(text)

    def expand(left: int, right: int) -> tuple[int, int]:
        while left >= 0 and right < length and text[left] == text[right]:
            left -= 1
            right += 1
        return left + 1, right - 1

    for index in range(length):
        for left, right in (expand(index, index), expand(index, index + 1)):
            size = right - left + 1
            if size > best:
                start = left
                best = size
    return text[start : start + best]
