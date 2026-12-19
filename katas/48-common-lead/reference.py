from __future__ import annotations


class Node:
    def __init__(self, value: str, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def common_lead(root: Node | None, a: str, b: str) -> str | None:
    if root is None:
        return None

    targets = {a, b}
    matches = 0
    # On exit, the change in matches counts targets in this subtree.
    stack: list[tuple[Node, int | None]] = [(root, None)]
    while stack:
        node, before = stack.pop()
        if before is not None:
            if matches - before == len(targets):
                return node.value
            continue

        stack.append((node, matches))
        if node.value in targets:
            matches += 1
        if node.right is not None:
            stack.append((node.right, None))
        if node.left is not None:
            stack.append((node.left, None))
    return None
