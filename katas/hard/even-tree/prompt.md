# Even tree

Build a binary search tree of distinct integers that stays balanced after every insertion. Support lookup, inorder traversal and height queries.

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

Start empty. At every node, values in the left subtree must be smaller and values in the right subtree larger. The heights of the two subtrees must differ by at most one at every node after each insertion.

- `insert(value)` adds a new value. Inserting a duplicate changes nothing.
- `contains(value)` reports whether the value is present.
- `inorder()` returns the values in increasing order, or `[]` for an empty tree.
- `height()` returns the number of nodes on the longest root-to-leaf path. An empty tree has height 0 and a single node has height 1.

The tests look for `left` and `right` in both sheets. They reject `sorted(`, `.sort(` and `bisect` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

## Examples

Insert 1, then 2, then 3. The height is 2, and the inorder list is `[1, 2, 3]`. The same height holds for 3, 2, 1 and for 3, 1, 2 and for 1, 3, 2.

Insert 1 through 7. The inorder list is `[1, 2, 3, 4, 5, 6, 7]` and the height is 3.

## Constraints

- Up to a few thousand inserts.
- Each insert, search, and height read is O(log n). The inorder list is O(n).

## In the interview

Can a tree satisfy the balance condition at its root and violate it elsewhere? Give an example or explain why it is impossible.

```bash
uv run dojo test 45
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
