# Even tree

Build a tree of integers that stays short after every insertion. The value chooses the side. Support lookup, an increasing listing, and height.

## What you are building

A new `EvenTree` is empty. It holds no values.

Each stored value lives in a node. The node has the integer, a left link, and a right link. A link is empty, or it is another node. The first value you store is the root. A child is the root of its own smaller tree: that node, and every node reached by following links downward from it. Call that smaller tree a subtree. A node with no children is a leaf.

The value chooses the side. The caller does not.

- Every value in the left subtree is smaller than the node.
- Every value in the right subtree is larger than the node.
- Each value is stored at most once.

`height` of a node is the number of nodes on the longest path that starts at that node and follows child links downward. Count the node itself. A leaf has height `1`. A missing child has height `0`. The tree's height is the root's height. An empty tree has height `0`.

After every insertion, the tree must obey the side rule, and it must also stay short at every node, not only at the root. At every node, the height of the left subtree and the height of the right subtree differ by at most one. A difference of two or more is not allowed. That difference rule is the balance condition.

Hanging each new value on a side and never rearranging can break that rule. Insert `1`, then `2`, then `3`, and the links fall into a chain:

```text
1
 \
  2
   \
    3
```

The root's right side has height `2` and its left side has height `0`. The difference is `2`. That tree is not allowed. The height must be `2`, and the increasing list must still be `[1, 2, 3]`. One shape that does both:

```text
  2
 / \
1   3
```

The same height, `2`, is required for insert order `3`, `2`, `1`, for `3`, `1`, `2`, and for `1`, `3`, `2`. A chain down the left side is the same kind of failure as the chain above.

`inorder` lists values by the sides. A leaf lists its own value. Any other node lists the left subtree, then its own value, then the right subtree, skipping a side that is missing. Because smaller values sit on the left, the list comes out increasing. Walk the links. Do not sort an array instead.

The tests look for `left` and `right` in both sheets. They reject `sorted(`, `.sort(`, and `bisect` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

Inserting a value that is already stored changes nothing. The list stays the same, and the height stays the same.

## Contract

```python
class EvenTree:
    def insert(self, value: int) -> None: ...
    def contains(self, value: int) -> bool: ...
    def inorder(self) -> list[int]: ...
    def height(self) -> int: ...
```

```javascript
export class EvenTree {
  insert(value) {}
  contains(value) {}
  inorder() {}
  height() {}
}
```

- `insert(value)` adds the value if it is absent. A duplicate changes nothing.
- `contains(value)` is true exactly when the value is stored.
- `inorder()` returns the stored values in increasing order, or `[]` when the tree is empty.
- `height()` is the node count above. An empty tree returns `0`. A single stored value returns `1`.

## Examples

An empty tree has height `0`, lists `[]`, and does not contain `1`.

Insert `1`, then `2`, then `3`. The height is `2`. The list is `[1, 2, 3]`.

Insert `3`, then `2`, then `1`. The height is `2`.

Insert `3`, then `1`, then `2`. The height is `2`. The list is `[1, 2, 3]`.

Insert `1`, then `3`, then `2`. The height is `2`. `contains(2)` is true. `contains(4)` is false.

Insert `1` through `7` in that order. The list is `[1, 2, 3, 4, 5, 6, 7]`. The height is `3`. Insert `4` again. The list is unchanged. The height stays `3`.

Insert `1` through `31` in that order. The list is `[1, 2, ..., 31]`. The height is at most `6`. `contains(31)` is true. `contains(0)` is false. `0` was never inserted.

## Constraints

- Up to a few thousand inserts.
- Each insert, search, and height read is O(log n). The inorder list is O(n).

## In the interview

Can a tree satisfy the balance condition at its root and violate it elsewhere? Give an example or explain why it is impossible.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 45
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
