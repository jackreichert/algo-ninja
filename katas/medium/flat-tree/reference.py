from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def flat_tree(root: Node | None) -> str:
    if root is None:
        return ""
    parts: list[str] = []

    def walk(node: Node | None) -> None:
        if node is None:
            # A missing child is still a token. Skipping it moves every later value.
            parts.append("#")
            return
        parts.append(str(node.value))
        walk(node.left)
        walk(node.right)

    walk(root)
    return ",".join(parts)


def read_flat(text: str) -> Node | None:
    if text == "":
        return None
    tokens = text.split(",")
    index = 0

    def take() -> Node | None:
        nonlocal index
        if index >= len(tokens):
            raise ValueError("short")
        token = tokens[index]
        index += 1
        if token == "#":
            return None
        digits = token[1:] if token.startswith("-") else token
        if digits == "" or not digits.isdigit():
            raise ValueError("bad token")
        node = Node(int(token))
        node.left = take()
        node.right = take()
        return node

    root = take()
    if root is None or index != len(tokens):
        raise ValueError("malformed")
    return root
