# Walkthrough: Ordered tree

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Return true when the tree is a search tree. Left values are strictly smaller. Right values are strictly larger. The rule applies to the whole subtree, not only to the child.

### Gotchas

- Comparing a node only with its parent. A deeper node can break an ancestor and still look fine next to its parent.
- Allowing equals. This tree rejects a repeated value.
- Updating the bound on the wrong side. The left walk lowers the high bound. The right walk raises the low bound.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Walk the tree in order and collect the values. The list must be strictly increasing. That is correct. It stores every value.

### Insight

Carry the open range a node must sit in. The root may hold any integer. A left child must be smaller than the node, so the high bound becomes the node. A right child must be larger, so the low bound becomes the node. A value on either bound is out of order.

### Walk `3` under `4` under `5`

`5` allows any value. Its right child `4` must be larger than `5`. `4` fails that bound.

The same walk accepts `8` with left `3` and right `10`. At `6`, the range is greater than `3` and smaller than `8`. `4` and `7` both sit inside it.

### Cost

- Time: O(n). Every node is read once.
- Memory: O(h) for the call stack. A skewed tree uses O(n). The inorder list uses O(n) up front.

## 3. The code

Write the best version on the sheet. The lesser version is here because an interview still asks to see it.

### Best solution

```python
from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def ordered_tree(root: Node | None) -> bool:
    def walk(node: Node | None, low: int | None, high: int | None) -> bool:
        if node is None:
            return True
        # A value sitting on a bound is out of order.
        if low is not None and node.value <= low:
            return False
        if high is not None and node.value >= high:
            return False
        return walk(node.left, low, node.value) and walk(node.right, node.value, high)

    return walk(root, None, None)
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `ordered_tree`. This version stores the inorder list, then checks that it rises.

```python
def ordered_tree_slow(root):
    values = []

    def walk(node):
        if node is None:
            return
        walk(node.left)
        values.append(node.value)
        walk(node.right)

    walk(root)
    return all(values[index] < values[index + 1] for index in range(len(values) - 1))
```

## Follow-ups

- Return the first value that breaks the range.
- Walk with an explicit stack of bounds when the tree may be a long chain.
- Confirm the inorder list with the same bounds, and compare the two answers on a tree that cheats its parent.

## Close the interview

"I carry a low bound and a high bound. A node sits strictly between them. The left walk lowers the high bound. The right walk raises the low bound."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
