def grid_fill(board: list[list[int]]) -> list[list[int]]:
    grid = [row[:] for row in board]
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty: list[tuple[int, int]] = []
    for r in range(9):
        for c in range(9):
            value = grid[r][c]
            if value == 0:
                empty.append((r, c))
                continue
            rows[r].add(value)
            cols[c].add(value)
            boxes[(r // 3) * 3 + (c // 3)].add(value)

    def place(index: int) -> bool:
        if index == len(empty):
            return True
        r, c = empty[index]
        box = (r // 3) * 3 + (c // 3)
        for digit in range(1, 10):
            if digit in rows[r] or digit in cols[c] or digit in boxes[box]:
                continue
            rows[r].add(digit)
            cols[c].add(digit)
            boxes[box].add(digit)
            grid[r][c] = digit
            if place(index + 1):
                return True
            rows[r].remove(digit)
            cols[c].remove(digit)
            boxes[box].remove(digit)
            grid[r][c] = 0
        return False

    place(0)
    return grid
