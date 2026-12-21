# Plain tree

Build a binary tree of integers. The caller chooses the side for each new value. From any node, list the values in inorder and report the height.

## What you are building

A node holds one integer. It also has two places a child can sit: a left child and a right child. Either place can be empty. Each node stores three things: the integer, a left link, and a right link. A link is empty, or it is another node.

The tree is those nodes, joined by the child links. The first node you create is the root. A child is the root of its own smaller tree: that node, and every node you reach by following left and right links downward from it. Call that smaller tree a subtree.

This tree is plain. The integer does not choose a side. The caller does. A larger number may sit to the left of a smaller one. Left does not mean a smaller value, and right does not mean a larger one.

A node with no children is a leaf.

## Contract

```python
class PlainTree:
    def __init__(self, value: int) -> None: ...
    def left(self, value: int) -> PlainTree: ...
    def right(self, value: int) -> PlainTree: ...
    def inorder(self) -> list[int]: ...
    def height(self) -> int: ...
```

```javascript
export class PlainTree {
  constructor(value) {}
  left(value) {}
  right(value) {}
  inorder() {}
  height() {}
}
```

`PlainTree(value)` creates one node. Both children are missing.

- `left(value)` creates a node with that value, attaches it as this node's left child, and returns the new node. A call on the returned node attaches a grandchild.
- `right(value)` does the same on the right.
- When that side already holds a child, raise `ValueError` and leave every node unchanged. The child that was already there stays.

`inorder()` lists the values in the subtree of the node you called it on. The list follows the sides. It is not the order of the calls, and it is not numeric order.

A leaf lists one value, its own. Any other node lists three parts, in this order:

1. The inorder list of the left child, when the left child exists.
2. This node's value.
3. The inorder list of the right child, when the right child exists.

The parent is outside that list. `inorder` on a child starts at the child.

`height()` is the number of nodes on the longest path that starts at this node and follows child links downward. Count this node. A leaf has height 1. A missing child has height 0.

The tests read `solution.py` and reject `sorted`, `list.sort`, and `bisect`. The JavaScript tests read `solution.js` and reject `.sort` and `.toSorted`. Walk the child links. The sides the caller chose are the order.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```text
    1
   / \
  2   3
 /
4
```

```python
root = PlainTree(1)
root.left(2).left(4)
root.right(3)
root.inorder() == [4, 2, 1, 3]
root.height() == 3
```

The calls create 1, then 2, then 4, then 3. The list is `[4, 2, 1, 3]`. `root.left(2)` returns the node 2, so `.left(4)` attaches 4 under 2. 4 comes before 2 because 4 is the left child of 2. That whole left list comes before 1 because 2 is the left child of 1. 3 comes last because it is the right child of 1. The longest downward path visits 1, then 2, then 4. That is three nodes, so the height is 3.

```text
  2
 / \
5   1
```

The calls create 2, then 5, then 1. `inorder` returns `[5, 2, 1]`. 5 comes first because the caller put 5 on the left, even though 5 is greater than 2. The height is 2.

A lone `PlainTree(8)` lists `[8]` and has height 1.

```text
1
 \
  2
   \
    3
```

Every child is on the right, so each value follows its parent. `inorder` returns `[1, 2, 3]`. The height is 3.

Start again at 1. Keep the node returned by `left(2)`. Attach 3 on the right of 1, then 4 on the right of 3. A second `left` on 1 raises, and 2 is still the left child. The root lists `[2, 1, 3, 4]`. The saved child lists `[2]`.

## Constraints

- `left` and `right` are O(1).
- `inorder` and `height` are O(n). Here n counts nodes you can reach downward from the node you called.

## In the interview

Can two trees have the same inorder list but different heights? Give an example or explain why it is impossible.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 41
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
