def star_match(text: str, pattern: str) -> bool:
    # A star matches any run, including empty. It is not glued to the previous letter.
    text_len = len(text)
    pattern_len = len(pattern)
    reach = [[False] * (pattern_len + 1) for _ in range(text_len + 1)]
    reach[0][0] = True
    for column in range(1, pattern_len + 1):
        if pattern[column - 1] == "*":
            reach[0][column] = reach[0][column - 1]
    for row in range(1, text_len + 1):
        for column in range(1, pattern_len + 1):
            mark = pattern[column - 1]
            if mark == "*":
                reach[row][column] = reach[row][column - 1] or reach[row - 1][column]
            elif mark == "?" or mark == text[row - 1]:
                reach[row][column] = reach[row - 1][column - 1]
    return reach[text_len][pattern_len]
