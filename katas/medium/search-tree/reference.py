from __future__ import annotations


class _Node:
    def __init__(self, value: int) -> None:
        self.value = value
        self.left: _Node | None = None
        self.right: _Node | None = None


class SearchTree:
    def __init__(self) -> None:
        self._root: _Node | None = None
        self._size = 0

    def insert(self, value: int) -> None:
        if self._root is None:
            self._root = _Node(value)
            self._size = 1
            return
        node = self._root
        while True:
            if value == node.value:
                return
            if value < node.value:
                if node.left is None:
                    node.left = _Node(value)
                    self._size += 1
                    return
                node = node.left
            else:
                if node.right is None:
                    node.right = _Node(value)
                    self._size += 1
                    return
                node = node.right

    def contains(self, value: int) -> bool:
        node = self._root
        while node is not None:
            if value == node.value:
                return True
            node = node.left if value < node.value else node.right
        return False

    def delete(self, value: int) -> None:
        parent = None
        node = self._root
        while node is not None and node.value != value:
            parent = node
            node = node.left if value < node.value else node.right
        if node is None:
            return

        # Copy the successor, then unlink it at its original position.
        if node.left is not None and node.right is not None:
            target = node
            parent, node = node, node.right
            while node.left is not None:
                parent, node = node, node.left
            target.value = node.value

        child = node.left if node.left is not None else node.right
        if parent is None:
            self._root = child
        elif parent.left is node:
            parent.left = child
        else:
            parent.right = child
        self._size -= 1

    def size(self) -> int:
        return self._size

    def inorder(self) -> list[int]:
        values: list[int] = []
        stack: list[_Node] = []
        node = self._root
        while stack or node is not None:
            while node is not None:
                stack.append(node)
                node = node.left
            node = stack.pop()
            values.append(node.value)
            node = node.right
        return values
