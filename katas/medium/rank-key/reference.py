def rank_key(tree: list | None, k: int) -> int:
    # Inorder visits keys from smallest to largest.
    count = 0
    answer = 0

    def walk(node: list | None) -> None:
        nonlocal count, answer
        if node is None or count >= k:
            return
        walk(node[1])
        if count >= k:
            return
        count += 1
        if count == k:
            answer = node[0]
            return
        walk(node[2])

    walk(tree)
    return answer
