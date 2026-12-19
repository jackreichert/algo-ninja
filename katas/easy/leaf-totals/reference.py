from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def leaf_totals(root: Node | None) -> list[int]:
    if root is None:
        return []
    totals: list[int] = []

    def walk(node: Node, running: int) -> None:
        running += node.value
        if node.left is None and node.right is None:
            totals.append(running)
            return
        if node.left is not None:
            walk(node.left, running)
        if node.right is not None:
            walk(node.right, running)

    walk(root, 0)
    return totals
