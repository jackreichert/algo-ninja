def palindrome_cuts(text: str) -> int:
    # A cut before a palindromic suffix costs one plus the cuts already paid.
    length = len(text)
    if length == 0:
        return 0
    is_pal = [[False] * length for _ in range(length)]
    for end in range(length):
        for start in range(end + 1):
            if text[start] == text[end] and (end - start <= 2 or is_pal[start + 1][end - 1]):
                is_pal[start][end] = True
    cuts = list(range(length))
    for end in range(length):
        if is_pal[0][end]:
            cuts[end] = 0
            continue
        for start in range(1, end + 1):
            if is_pal[start][end]:
                paid = cuts[start - 1] + 1
                if paid < cuts[end]:
                    cuts[end] = paid
    return cuts[-1]
