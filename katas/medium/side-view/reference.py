def side_view(tree: list | None) -> list[int]:
    # The last node of each breadth-first row is the side view.
    if tree is None:
        return []
    view: list[int] = []
    level = [tree]
    while level:
        view.append(level[-1][0])
        nxt = []
        for node in level:
            left, right = node[1], node[2]
            if left is not None:
                nxt.append(left)
            if right is not None:
                nxt.append(right)
        level = nxt
    return view
