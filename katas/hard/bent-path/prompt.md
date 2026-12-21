# Bent path

Find the largest sum of node values along any nonempty path in a binary tree.

## What you are given

You do not build the tree. Each node stores an integer value, a left link, and a right link. A link is empty, or it is another node. That integer is the node's score.

The root is the node you are handed. A missing root means there is no tree.

A path is a chain of nodes. Each step follows one parent-child link. You may walk the link from parent to child or from child to parent. No node appears twice. The path may start at any node and end at any node. It does not have to start at the root, and it does not have to end at a leaf.

A path does not branch. At one node you can arrive from the left child and leave toward the right child, or arrive from a child and leave toward the parent. You cannot include both children and also keep going somewhere else in a third direction. Two nodes that do not share a link are not a path by themselves.

A single node is a path. Its sum is its own value.

## Contract

The node class is given. Write the function.

```python
class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def bent_path(root: Node | None) -> int | None:
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function bentPath(root) {}
```

Return the greatest sum of the values on such a path, including both ends. Values may be negative. You may leave a negative neighbor off the path. You may not skip the node in the middle of a link you use.

The sum is not the total of every node in the tree. It is not the longest chain. A path of one node can beat a longer path.

Return `None` for an empty tree. There is no empty path in a nonempty tree. If every value is negative, the best path is the single largest value, not zero.

In JavaScript, use `null` for `None`.

## Examples

```text
  1
 / \
2   3
```

```python
bent_path(Node(1, Node(2), Node(3))) == 6
```

The path `2—1—3` bends at 1. The sum is 6. `2` and `3` do not share a link, so `2` plus `3` without `1` is not a path.

```text
  -1
 /
-2
```

```python
bent_path(Node(-1, Node(-2), None)) == -1
bent_path(Node(-8)) == -8
bent_path(None) is None
```

The path through `-2` and `-1` sums to `-3`, which loses to the single node `-1`. A tree whose only value is `-8` returns `-8`, not `0`.

```text
   2
  / \
-1  -1
```

The bend `-1—2—(-1)` sums to 0. Either arm `-1—2` sums to 1. The single node `2` wins.

```text
   1
  / \
 5  -4
```

`5—1` sums to 6. The bend `5—1—(-4)` sums to 2. Drop `-4`. The best path does not have to use every neighbor.

## Constraints

- Up to a few thousand nodes.
- Aim for one walk, O(n) time, O(height) extra memory.

## In the interview

If the caller also needs the endpoints of a best path, how would you identify them when several nodes have equal scores?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 49
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
