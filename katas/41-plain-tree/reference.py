from __future__ import annotations


class PlainTree:
    def __init__(self, value: int) -> None:
        self._value = value
        self._left: PlainTree | None = None
        self._right: PlainTree | None = None

    def left(self, value: int) -> PlainTree:
        # This side already holds a subtree. Replacing it would drop that subtree.
        if self._left is not None:
            raise ValueError("left is taken")
        child = PlainTree(value)
        self._left = child
        return child

    def right(self, value: int) -> PlainTree:
        # This side already holds a subtree. Replacing it would drop that subtree.
        if self._right is not None:
            raise ValueError("right is taken")
        child = PlainTree(value)
        self._right = child
        return child

    def inorder(self) -> list[int]:
        values: list[int] = []
        if self._left is not None:
            values.extend(self._left.inorder())
        # Left subtree, then this value. Appending this value before the left subtree is a preorder walk.
        values.append(self._value)
        if self._right is not None:
            values.extend(self._right.inorder())
        return values

    def height(self) -> int:
        # A missing child has height 0. Counting it as 1 makes a leaf report 2.
        left_height = 0 if self._left is None else self._left.height()
        right_height = 0 if self._right is None else self._right.height()
        return 1 + max(left_height, right_height)
