def queen_board(n: int) -> int:
    if n == 0:
        return 1
    used_col: set[int] = set()
    used_diag: set[int] = set()
    used_anti: set[int] = set()
    count = 0

    def place(row: int) -> None:
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            diag = row - col
            anti = row + col
            if col in used_col or diag in used_diag or anti in used_anti:
                continue
            used_col.add(col)
            used_diag.add(diag)
            used_anti.add(anti)
            place(row + 1)
            used_col.remove(col)
            used_diag.remove(diag)
            used_anti.remove(anti)

    place(0)
    return count
