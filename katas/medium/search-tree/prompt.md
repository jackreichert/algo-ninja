# Search tree

Build a binary search tree that stores distinct integers and supports insertion, lookup and deletion.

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

Start empty. For every node, all values in its left subtree must be smaller and all values in its right subtree larger. Preserve this ordering after every update.

- `insert(value)` adds the value if absent. Inserting a duplicate changes nothing.
- `contains(value)` returns true exactly when the value is present.
- `delete(value)` removes the value if present. Deleting a missing value changes nothing.
- `size()` returns the number of stored values.
- `inorder()` returns all stored values in increasing order, or `[]` for an empty tree.

The tests look for `left` and `right` in both sheets. They reject `sorted(`, `.sort(` and `bisect` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

## Examples

Insert 5, 3, 7, 2, 4. `contains(4)` is true. `contains(6)` is false. `inorder` returns `[2, 3, 4, 5, 7]`. The size is 5. Delete 3. `inorder` returns `[2, 4, 5, 7]`. The size is 4.

## Constraints

- `insert`, `contains`, and `delete` take O(h) time for a tree of height `h`.
- The tree does not have to stay balanced.

## In the interview

Insert 5, 2, 9, 7 and 8 in order, then delete 5. Which results should a test require, and which aspects of the tree's shape may vary?

```bash
uv run dojo test 44
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
