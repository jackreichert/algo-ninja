from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def closest_value(root: Node | None, target: int) -> int | None:
    best: int | None = None
    node = root
    while node is not None:
        distance = abs(node.value - target)
        best_distance = None if best is None else abs(best - target)
        closer = best is None or distance < best_distance
        tie_to_smaller = best is not None and distance == best_distance and node.value < best
        if closer or tie_to_smaller:
            best = node.value
        if target < node.value:
            node = node.left
        elif target > node.value:
            node = node.right
        else:
            return node.value
    return best
