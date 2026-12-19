# Walkthrough: Bent path

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The maximum sum of any connected path, including a path that bends at a node. An empty tree is `None`. Negative scores may be skipped when they hurt the sum.

### Gotchas

- Returning only root-to-leaf sums. The best path may start and end in the middle.
- Passing both arms up to the parent. A path has no branch.
- Always extending into a child. A negative child should be dropped.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

List every pair of nodes and, if the path between them is unique, score it. That is correct and quadratic or worse.

### Insight

Each node returns the best downward sum a parent could continue. That is the node plus the better child, or the node alone when both children are negative. The bend, node plus both children, is a candidate for the answer and is not returned upward.

### Walk

Node 1 with children 2 and 3. Each child returns itself. The bend is `2 + 1 + 3`. Node `-1` with child `-2` drops the child, because `-2` is worse than stopping. The answer is `-1`.

### Cost

- Time: O(n).
- Memory: O(height) for the call stack.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def bent_path(root: Node | None) -> int | None:
    if root is None:
        return None
    best = root.value

    def gain(node: Node | None) -> int:
        nonlocal best
        if node is None:
            return 0
        left = max(gain(node.left), 0)
        right = max(gain(node.right), 0)
        best = max(best, node.value + left + right)
        # A parent can continue through only one arm. A negative arm is dropped.
        return node.value + max(left, right)

    gain(root)
    return best
```

This is the same code as `reference.py`.

## Follow-ups

- The path may use each node, and you also want the path itself. Store the child choice that produced the gain.
- Scores are all positive. The best path is then the sum of the whole tree only if the tree is a path. Say why a branch still forces a choice.

## Close the interview

"I return the best single arm upward. The bend, both arms plus the node, is scored as an answer and is not passed to the parent. A negative arm is dropped."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
