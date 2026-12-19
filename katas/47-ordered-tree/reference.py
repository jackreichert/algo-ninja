from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def ordered_tree(root: Node | None) -> bool:
    def walk(node: Node | None, low: int | None, high: int | None) -> bool:
        if node is None:
            return True
        # A value sitting on a bound is out of order.
        if low is not None and node.value <= low:
            return False
        if high is not None and node.value >= high:
            return False
        return walk(node.left, low, node.value) and walk(node.right, node.value, high)

    return walk(root, None, None)
