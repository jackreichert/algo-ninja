# Walkthrough: Row bands

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Return the node values one row at a time. The root row comes first. Inside a row, go left to right.

### Gotchas

- Appending a child to the row you are still scanning. The row grows during the scan and the walk never finishes.
- Skipping an empty child and then swapping the sides. The left child comes first even when the right child is the only one.
- Returning one flat list. Each row is its own list.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For each depth, walk the whole tree and collect the nodes at that depth. Repeat until a depth is empty. That is correct and it visits the tree once per row.

### Insight

One pass can carry the current row. Its children are exactly the next row. A queue does the same thing if you record how many nodes belong to the row before you read them.

### Walk the sample tree

The root row is `[1]`. Its children are `[2, 3]`. The children of that row are `[4, 5]`. The next row is empty, so the walk stops.

`[[1], [2, 3], [4, 5]]`.

### Cost

- Time: O(n). Each node is read once.
- Memory: O(n) for the rows and the queue. The widest row sets the extra memory.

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
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `row_bands`. This walk repeats a full scan for every depth.

```python
def row_bands_slow(root):
    if root is None:
        return []
    bands = []

    def at_depth(node, depth, target):
        if node is None:
            return
        if depth == target:
            bands[-1].append(node.value)
            return
        at_depth(node.left, depth + 1, target)
        at_depth(node.right, depth + 1, target)

    depth = 0
    while True:
        bands.append([])
        at_depth(root, 0, depth)
        if not bands[-1]:
            bands.pop()
            break
        depth += 1
    return bands
```

## Follow-ups

- Record only the rightmost value of each row.
- Reverse every other row.
- One flat list, with a marker between rows.

## Close the interview

"I walk one row at a time. The current row's children, left then right, are the next row. I finish the current row before I read those children."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
