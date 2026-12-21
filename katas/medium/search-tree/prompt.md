# Search tree

Build a tree of integers that supports insertion, lookup, and deletion. The value chooses the side.

## What you are building

A new `SearchTree` is empty. It holds no values. `size` is 0.

Each stored value lives in a node. The node has the integer, a left link, and a right link. A link is empty, or it is another node. The first value you store is the root. A child is the root of its own smaller tree: that node, and every node you reach by following links downward. Call that smaller tree a subtree.

The caller does not pick a side. The value does.

- Every value in the left subtree is smaller than the node.
- Every value in the right subtree is larger than the node.
- Each value is stored at most once.

That rule holds at every node, after every insert and every delete.

`inorder` lists the values in the whole tree. A leaf, a node with no children, lists its own value. Any other node lists three parts, in this order:

1. The inorder list of the left subtree, when the left child exists.
2. This node's value.
3. The inorder list of the right subtree, when the right child exists.

Because every left value is smaller and every right value is larger, that list comes out increasing. It is still a walk of the links. It is not a sort of an array you kept on the side. An empty tree lists `[]`.

The tests look for `left` and `right` in both sheets. They reject `sorted(`, `.sort(`, and `bisect` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

You do not have to rearrange nodes to keep paths short. Inserting `0`, then `1`, then `2`, and so on, may hang each new value on the right and make one long chain.

`delete` removes one stored value when it is present. Every other stored value stays. `size` drops by one. `inorder` is still increasing and still follows the side rule. Deleting a missing value changes nothing.

The tests do not require a particular shape after a delete. They do not require a particular node to become the root. They require the stored values, the increasing list, the size, and the answers from `contains`.

## Contract

```python
class SearchTree:
    def insert(self, value: int) -> None: ...
    def contains(self, value: int) -> bool: ...
    def delete(self, value: int) -> None: ...
    def size(self) -> int: ...
    def inorder(self) -> list[int]: ...
```

```javascript
export class SearchTree {
  insert(value) {}
  contains(value) {}
  delete(value) {}
  size() {}
  inorder() {}
}
```

- `insert(value)` adds the value if it is absent. Inserting a duplicate changes nothing.
- `contains(value)` is true exactly when the value is stored.
- `delete(value)` removes the value if it is stored. Deleting a missing value changes nothing.
- `size()` is the number of stored values.
- `inorder()` returns the stored values in increasing order, or `[]` when the tree is empty.

## Examples

Insert `5`, `3`, `7`, `2`, `4`. One shape that follows the side rule is:

```text
      5
     / \
    3   7
   / \
  2   4
```

`contains(4)` is true. `contains(6)` is false. `inorder` returns `[2, 3, 4, 5, 7]`. The size is `5`.

Delete `3`. In that picture, `3` has values on both sides. `contains(3)` is false. `inorder` returns `[2, 4, 5, 7]`. The size is `4`. The tests do not require `2` or `4` to sit where `3` sat.

Insert `8`, `3`, `10`, `1`, `6`, `14`, `4`, `7`, `13`. The increasing list is `[1, 3, 4, 6, 7, 8, 10, 13, 14]`, and the size is `9`. If each insert only hangs the new value where the side rule puts it, then `3` has smaller values on its left and larger values on its right, `14` has only a smaller value below it, and `1` has nothing below it. Other shapes are allowed. The lists after the deletes are not optional:

- Delete `3`. The list is `[1, 4, 6, 7, 8, 10, 13, 14]`. The size is `8`.
- Delete `14`. The list is `[1, 4, 6, 7, 8, 10, 13]`. The size is `7`.
- Delete `1`. The list is `[4, 6, 7, 8, 10, 13]`. The size is `6`.
- Delete `8`. The list is `[4, 6, 7, 10, 13]`. The size is `5`. `contains(8)` is false. `contains(10)` is true.
- Delete `100`. The list and the size stay the same. `100` was never stored.

Insert `5`, `2`, `9`, `7`, `8`, placing each new value by the side rule and not rearranging further:

```text
      5
     / \
    2   9
       /
      7
       \
        8
```

Delete `5`. The remaining values are `2`, `7`, `8`, and `9`. `inorder` returns `[2, 7, 8, 9]`. The size is `4`. `8` is still in the list. The tests do not require `7`, `8`, or `9` to sit in a particular place.

An empty tree has size `0`, lists `[]`, and does not contain `2`. Deleting `2` leaves it empty. Insert `2`, then insert `2` again. The size stays `1`, and the list is `[2]`. Delete `2`. The tree is empty again.

Insert the integers `0` through `1499` in that order, then delete `1499`. `inorder` returns `0` through `1498`. The sheet has to finish on that chain.

## Constraints

- `insert`, `contains`, and `delete` take O(h) time. Here `h` is the number of nodes on the longest path from the root downward.
- You do not have to keep those paths short.

## In the interview

Insert 5, 2, 9, 7 and 8 in order, then delete 5. Which results should a test require, and which aspects of the tree's shape may vary?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 44
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
