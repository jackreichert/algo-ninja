from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def bent_path(root: Node | None) -> int | None:
    if root is None:
        return None
    best = root.value

    def gain(node: Node | None) -> int:
        nonlocal best
        if node is None:
            return 0
        left = max(gain(node.left), 0)
        right = max(gain(node.right), 0)
        best = max(best, node.value + left + right)
        # A parent can continue through only one arm. A negative arm is dropped.
        return node.value + max(left, right)

    gain(root)
    return best
