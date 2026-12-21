def palindrome_count(text: str) -> int:
    # Every center, odd and even, counts each palindrome it can grow.
    count = 0
    length = len(text)
    for center in range(length):
        left = right = center
        while left >= 0 and right < length and text[left] == text[right]:
            count += 1
            left -= 1
            right += 1
        left = center
        right = center + 1
        while left >= 0 and right < length and text[left] == text[right]:
            count += 1
            left -= 1
            right += 1
    return count
