def zigzag_rows(root: list | None) -> list[list[int]]:
    if root is None:
        return []
    rows: list[list[int]] = []
    level = [root]
    left_to_right = True
    while level:
        values = [node[0] for node in level]
        if not left_to_right:
            values.reverse()
        rows.append(values)
        nxt = []
        for node in level:
            if node[1] is not None:
                nxt.append(node[1])
            if node[2] is not None:
                nxt.append(node[2])
        level = nxt
        left_to_right = not left_to_right
    return rows
