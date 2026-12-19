def letter_path(board: list[list[str]], word: str) -> bool:
    letters = list(word)
    if not board or not board[0]:
        return letters == []
    width = len(board[0])
    if any(len(row) != width for row in board):
        raise ValueError("ragged")
    for row in board:
        for cell in row:
            if len(cell) != 1:
                raise ValueError("cell")
    if not letters:
        return True
    used = [[False] * width for _ in board]

    def walk(row: int, col: int, index: int) -> bool:
        if index == len(letters):
            return True
        if not (0 <= row < len(board) and 0 <= col < width):
            return False
        if used[row][col] or board[row][col] != letters[index]:
            return False
        used[row][col] = True
        found = (
            index + 1 == len(letters)
            or walk(row + 1, col, index + 1)
            or walk(row - 1, col, index + 1)
            or walk(row, col + 1, index + 1)
            or walk(row, col - 1, index + 1)
        )
        # Undo the mark. A later start may need this cell.
        used[row][col] = False
        return found

    return any(walk(row, col, 0) for row in range(len(board)) for col in range(width))
