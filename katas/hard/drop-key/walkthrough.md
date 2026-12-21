# Walkthrough: Drop key

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: a new strict search tree with the key removed. Two children use the right successor.

### Gotchas

- Promoting the left child when both children exist can break the search order.
- Editing the caller's nested lists shares the mutation. Build new nodes on the way back.

## 2. The solutions

### Slow version

Collect the inorder values, drop the key, and build a fresh tree. That works and throws away the structure you could have reused.

### Insight

Recurse to the key. No left child means the right child replaces the node, and the mirror of that handles one right-less node. With both children, the successor is found by walking left from the right child. Place its value here and delete that same value from the right subtree.

### Walk, drop 3

- 3 is left of 5, so the new root keeps 5 and a new left subtree.
- 3 has two children. Successor 4 replaces 3.
- Deleting 4 from `[4, None, None]` returns `None`.
- The left subtree is `[4, [2, None, None], None]`.

### Cost

Proportional to the height for the search, plus the walk to the successor.

## 3. The code

```python
def drop_key(root: list | None, key: int) -> list | None:
    if root is None:
        return None
    value, left, right = root
    if key < value:
        return [value, drop_key(left, key), right]
    if key > value:
        return [value, left, drop_key(right, key)]
    if left is None:
        return right
    if right is None:
        return left
    successor = right
    while successor[1] is not None:
        successor = successor[1]
    return [successor[0], left, drop_key(right, successor[0])]
```

## Follow-ups

What do you return when the deleted key is the only node?

How would you delete the largest key in the left subtree instead, and when is that shape different?
