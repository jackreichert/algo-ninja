# Walkthrough: Even tree

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A search tree you insert into. It stays balanced, so the height stays logarithmic. Duplicates do nothing. There is no delete.

### Gotchas

- Repairing only the insert path's top. A zigzag needs the child rotated before the node.
- Forgetting to recompute height after a rotation. The next lean then reads a stale number.
- Treating a duplicate as a second node. The inorder list would show it twice.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Insert into a plain search tree and ignore the shape. Sorted inserts become a line, and the height is n.

### Insight

Keep the lean on the way back up from the insert. One rotation fixes a straight imbalance. A zigzag needs the child turned first so the middle value rises.

### Walk

Insert 1, then 2, then 3. The node 1 leans at -2 and its right child leans right, so one left rotation leaves 2 at the root with 1 and 3 under it. Insert 3, then 1, then 2. The node 3 is left-heavy and its left child leans right, so the child rotates first and 2 rises.

### Cost

- Time: O(log n) for insert, contains, and height. O(n) for the inorder list.
- Memory: O(n) for the nodes.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Delete a node. The same four shapes show up on the way back from the removed leaf or the inorder neighbor.
- Report the lean of the root after each insert. It is always -1, 0, or 1.

## Close the interview

"I recompute the lean on the way up. A straight heavy side is one rotation. A zigzag rotates the child first."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
