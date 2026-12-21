# Walkthrough: Tree width

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the longest path, in edges. Empty and single-node trees are 0.

### Gotchas

- Counting nodes on the path returns 4 for the sample. The contract wants edges, which is 3.
- Returning only the root's left-plus-right is right for the sample and wrong when the longest bend sits entirely in one subtree.

## 2. The solutions

### Slow version

From every node, search the farthest node, then search again. That finds the diameter and repeats a lot of walks.

### Insight

A depth walk returns the edges from a node down to its deepest leaf, where a leaf's children contribute 0 and the leaf returns 1 to its parent. At the node, left plus right is the bend in edges. Keep the maximum bend. The value returned to the parent is not the answer unless that bend wins.

### Walk the sample

- `4` and `5` return 1. Their bend is 0.
- `2` sees 1 + 1 and records 2. It returns 2.
- `3` returns 1.
- `1` sees 2 + 1 and records 3.
- The width is 3.

### Cost

One walk, proportional to the number of nodes, plus the call stack.

## 3. The code

```python
def tree_width(root: list | None) -> int:
    best = 0

    def height(node: list | None) -> int:
        nonlocal best
        if node is None:
            return 0
        left = height(node[1])
        right = height(node[2])
        best = max(best, left + right)
        return 1 + max(left, right)

    height(root)
    return best
```

## Follow-ups

What would you return if the caller wanted the number of nodes on that path?

How does the bend change if an edge has a length other than 1?
