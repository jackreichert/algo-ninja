from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def row_bands(root: Node | None) -> list[list[int]]:
    if root is None:
        return []
    bands: list[list[int]] = []
    level = [root]
    while level:
        bands.append([node.value for node in level])
        nxt: list[Node] = []
        for node in level:
            if node.left is not None:
                nxt.append(node.left)
            if node.right is not None:
                nxt.append(node.right)
        level = nxt
    return bands
