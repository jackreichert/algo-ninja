def weave_text(left: str, right: str, text: str) -> bool:
    # Take the next letter from left or from right, and nowhere else.
    if len(left) + len(right) != len(text):
        return False
    rows = len(left)
    cols = len(right)
    ok = [False] * (cols + 1)
    ok[0] = True
    for col in range(1, cols + 1):
        ok[col] = ok[col - 1] and right[col - 1] == text[col - 1]
    for row in range(1, rows + 1):
        ok[0] = ok[0] and left[row - 1] == text[row - 1]
        for col in range(1, cols + 1):
            take_left = ok[col] and left[row - 1] == text[row + col - 1]
            take_right = ok[col - 1] and right[col - 1] == text[row + col - 1]
            ok[col] = take_left or take_right
    return ok[cols]
