def board_words(board: list[list[str]], words: list[str]) -> list[str]:
    # A trie shares prefixes. The search puts each letter back when it retreats.
    if not board or not board[0]:
        return []
    root: dict = {}
    for word in words:
        if word == "":
            continue
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node["$"] = word
    rows = len(board)
    cols = len(board[0])
    found: set[str] = set()

    def walk(row: int, col: int, node: dict) -> None:
        char = board[row][col]
        nxt = node.get(char)
        if nxt is None:
            return
        hit = nxt.get("$")
        if hit is not None:
            found.add(hit)
        board[row][col] = "#"
        for next_row, next_col in (
            (row + 1, col),
            (row - 1, col),
            (row, col + 1),
            (row, col - 1),
        ):
            if (
                0 <= next_row < rows
                and 0 <= next_col < cols
                and board[next_row][next_col] != "#"
            ):
                walk(next_row, next_col, nxt)
        board[row][col] = char

    for row in range(rows):
        for col in range(cols):
            walk(row, col, root)
    return sorted(found)
