def drop_key(root: list | None, key: int) -> list | None:
    if root is None:
        return None
    value, left, right = root
    if key < value:
        return [value, drop_key(left, key), right]
    if key > value:
        return [value, left, drop_key(right, key)]
    if left is None:
        return right
    if right is None:
        return left
    successor = right
    while successor[1] is not None:
        successor = successor[1]
    return [successor[0], left, drop_key(right, successor[0])]
