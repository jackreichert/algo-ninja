# Walkthrough: Flat tree

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Turn a tree into a preorder line, and turn that line back into a tree. `#` is a missing child. The empty string is no tree.

### Gotchas

- Omitting the token for a missing child. Every later value then lands on the wrong node.
- Writing `#` for an empty tree. The empty tree is the empty string.
- Accepting a line that still has tokens after the root's two subtrees.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Store the tree in level order and pad every missing child on the last real level. That works and spends tokens on gaps you never visit.

### Insight

Preorder already names the node before its children, so one token stream is enough. The reader uses the same order and learns the shape from the `#` marks.

### Walk

`Node(1, Node(2), Node(3))` writes `1`, then `2`, then two `#` for the children of 2, then `3`, then two `#`. The line is `1,2,#,#,3,#,#`. Reading consumes those seven tokens and has none left.

### Cost

- Time: O(n).
- Memory: O(n) for the line, and O(height) for the call stack.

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
```

This is the same code as `reference.py`.

## Follow-ups

- The next token arrives from a stream and you cannot split the whole line first. The same recursive read works on an iterator.
- Values may be any string that is not `#`. You need a quoting rule before the comma is safe.

## Close the interview

"I write the node, then the left subtree, then the right, and a missing child is #. The reader consumes one token per call and rejects a line that does not end with the tree."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
