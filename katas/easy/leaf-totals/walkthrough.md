# Walkthrough: Leaf totals

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Add the scores from the root down to each leaf. Return those sums from the left leaf to the right leaf.

### Gotchas

- Treating a one-child node as a leaf. The path still has to continue.
- Forgetting to add the node you are on. The total then misses that score.
- Visiting the right child first. The list would come out right to left.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Store each root-to-leaf path as a list of scores, then sum the list at each leaf. That is correct. The path list is extra memory you can avoid.

### Insight

Pass the running total. Add this score, and record the total when both children are missing. Otherwise visit the left child, then the right child.

### Walk the sample tree

`1` starts the total. Left goes to `2`, then to `4`. `4` is a leaf, so record `7`. Back at `2`, the right child `5` records `8`. Back at `1`, the right child `3` is a leaf and records `4`.

`[7, 8, 4]`.

### Cost

- Time: O(n). Each node is visited once.
- Memory: O(h) for the call stack, plus the list of totals. One total per leaf.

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


def leaf_totals(root: Node | None) -> list[int]:
    if root is None:
        return []
    totals: list[int] = []

    def walk(node: Node, running: int) -> None:
        running += node.value
        if node.left is None and node.right is None:
            totals.append(running)
            return
        if node.left is not None:
            walk(node.left, running)
        if node.right is not None:
            walk(node.right, running)

    walk(root, 0)
    return totals
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `leaf_totals`. This version keeps the path and sums it at each leaf.

```python
def leaf_totals_slow(root):
    if root is None:
        return []
    totals = []

    def walk(node, path):
        path.append(node.value)
        if node.left is None and node.right is None:
            totals.append(sum(path))
        else:
            if node.left is not None:
                walk(node.left, path)
            if node.right is not None:
                walk(node.right, path)
        path.pop()

    walk(root, [])
    return totals
```

## Follow-ups

- Return the paths themselves, each as a list of scores.
- The path whose total is closest to a target.
- When every score is positive and you only want paths that hit a target, drop a branch that has already passed the target.

## Close the interview

"I add each score to a running total. A leaf records that total. I visit the left child, then the right child."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
