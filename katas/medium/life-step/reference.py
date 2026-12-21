def life_step(board: list[list[int]]) -> list[list[int]]:
    # Counts come from the input. A cell just written is not a neighbor yet.
    rows = len(board)
    cols = len(board[0]) if rows else 0

    def alive(row, col):
        if 0 <= row < rows and 0 <= col < cols:
            return board[row][col]
        return 0

    out = []
    for row in range(rows):
        line = []
        for col in range(cols):
            neighbors = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if dr or dc:
                        neighbors += alive(row + dr, col + dc)
            if board[row][col] == 1:
                line.append(1 if neighbors in (2, 3) else 0)
            else:
                line.append(1 if neighbors == 3 else 0)
        out.append(line)
    return out
