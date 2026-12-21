def pattern_match(text: str, pattern: str) -> bool:
    # A star repeats the previous unit, including a dot. The match covers the whole text.
    rows = len(text)
    cols = len(pattern)
    ok = [[False] * (cols + 1) for _ in range(rows + 1)]
    ok[0][0] = True
    for col in range(2, cols + 1):
        if pattern[col - 1] == "*":
            ok[0][col] = ok[0][col - 2]
    for row in range(1, rows + 1):
        for col in range(1, cols + 1):
            token = pattern[col - 1]
            if token == "*" and col >= 2:
                ok[row][col] = ok[row][col - 2]
                unit = pattern[col - 2]
                if unit == "." or unit == text[row - 1]:
                    ok[row][col] = ok[row][col] or ok[row - 1][col]
            elif token == "." or token == text[row - 1]:
                ok[row][col] = ok[row - 1][col - 1]
    return ok[rows][cols]
