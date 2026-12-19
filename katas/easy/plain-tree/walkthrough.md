# Walkthrough: Plain tree

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A node with a value and two optional children. `left` and `right` attach a child and return it. `inorder` lists left, then the node, then right. `height` is the number of nodes on the longest path down from this node.

### Gotchas

- Replacing a child that is already there. The old subtree disappears, and the tests want `ValueError` with the tree unchanged.
- Listing this value before its left subtree. That is a preorder walk. Left of 1 holding 2 lists `[2, 1]`, not `[1, 2]`.
- Sorting the values. A root 2 with left 5 and right 1 lists `[5, 2, 1]`.
- Counting a missing child as height 1. A leaf then reports 2. A missing child has height 0, and a leaf has height 1.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Store every value in one list and sort it when asked for `inorder`. The links are gone, so the shape `[5, 2, 1]` cannot be told from a sorted triple.

### Insight

The node is the tree. `left` and `right` store the child on that side and return the child, so the next call lands on the child rather than the root. `inorder` asks the left child for its list, appends this value, then asks the right child. `height` asks both children and keeps the larger answer, then adds one. A missing child answers 0.

### Walk 1, left 2, left 4, right 3

The root is 1. Its left child is 2, and 2's left child is 4. The root's right child is 3. The left list under 2 is `[4, 2]`. The root then writes 1, then 3. The list is `[4, 2, 1, 3]`. The longest path has three nodes, so the height is 3.

### Cost

- Time: O(1) for `left` and `right`. O(n) for `inorder` and `height`.
- Memory: O(n) nodes. The walk uses O(h) stack frames.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Sum each root-to-leaf path, left to right. That is kata 42.
- List the values one level at a time. That is kata 43. The ring queue is kata 10.
- Keep smaller values on the left and larger values on the right, and delete a value. That is kata 44.

## Close the interview

"Each node holds a value, a left child, and a right child. left and right return the new child. inorder is left, node, right. height is one more than the taller child, and a missing child counts as zero."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
