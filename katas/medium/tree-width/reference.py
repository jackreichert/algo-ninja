def tree_width(root: list | None) -> int:
    best = 0

    def height(node: list | None) -> int:
        nonlocal best
        if node is None:
            return 0
        left = height(node[1])
        right = height(node[2])
        best = max(best, left + right)
        return 1 + max(left, right)

    height(root)
    return best
