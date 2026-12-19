from __future__ import annotations


class _Node:
    def __init__(self, value: int) -> None:
        self.value = value
        self.left: _Node | None = None
        self.right: _Node | None = None
        self.height = 1


def _height(node: _Node | None) -> int:
    if node is None:
        return 0
    return node.height


def _refresh(node: _Node) -> None:
    node.height = 1 + max(_height(node.left), _height(node.right))


def _lean(node: _Node) -> int:
    return _height(node.left) - _height(node.right)


def _rotate_right(node: _Node) -> _Node:
    child = node.left
    assert child is not None
    node.left = child.right
    child.right = node
    _refresh(node)
    _refresh(child)
    return child


def _rotate_left(node: _Node) -> _Node:
    child = node.right
    assert child is not None
    node.right = child.left
    child.left = node
    _refresh(node)
    _refresh(child)
    return child


def _rebalance(node: _Node) -> _Node:
    _refresh(node)
    lean = _lean(node)
    # A left-heavy node whose left child leans right is a zigzag. Rotate the child first.
    if lean > 1:
        assert node.left is not None
        if _lean(node.left) < 0:
            node.left = _rotate_left(node.left)
        return _rotate_right(node)
    if lean < -1:
        assert node.right is not None
        if _lean(node.right) > 0:
            node.right = _rotate_right(node.right)
        return _rotate_left(node)
    return node


class EvenTree:
    def __init__(self) -> None:
        self._root: _Node | None = None

    def insert(self, value: int) -> None:
        def place(node: _Node | None) -> _Node:
            if node is None:
                return _Node(value)
            if value == node.value:
                return node
            if value < node.value:
                node.left = place(node.left)
            else:
                node.right = place(node.right)
            return _rebalance(node)

        self._root = place(self._root)

    def contains(self, value: int) -> bool:
        node = self._root
        while node is not None:
            if value == node.value:
                return True
            node = node.left if value < node.value else node.right
        return False

    def inorder(self) -> list[int]:
        values: list[int] = []

        def walk(node: _Node | None) -> None:
            if node is None:
                return
            walk(node.left)
            values.append(node.value)
            walk(node.right)

        walk(self._root)
        return values

    def height(self) -> int:
        return _height(self._root)
