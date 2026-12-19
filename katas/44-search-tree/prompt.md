# Search tree

Build a binary search tree of integers. Smaller values go left. Larger values go right.

Plain tree, kata 41, is the node with a left child and a right child. This kata keeps smaller values on the left.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`insert` adds a value. Inserting a value that is already present changes nothing. `contains` reports whether the value is in the tree. `delete` removes one copy of the value. Deleting a missing value changes nothing. `size` is the number of values in the tree. `inorder` returns the values from smallest to largest.

Each node has a value, a left child, and a right child.

The tests read `solution.py` and reject `sorted`, `list.sort`, and `bisect`. The JavaScript tests read `solution.js` and reject `.sort` and `.toSorted`.

## Examples

Insert 5, 3, 7, 2, 4. `contains(4)` is true. `contains(6)` is false. `inorder` returns `[2, 3, 4, 5, 7]`. The size is 5. Delete 3. `inorder` returns `[2, 4, 5, 7]`. The size is 4.

## Constraints

- `insert`, `contains`, and `delete` walk the height of the tree.
- The tree does not have to stay balanced.

## In the interview

Delete 5 from a tree built by inserting 5, 2, 9, 7 and 8 in that order. Where does 8 end up if you use the successor? Show why the size changes exactly once.

```bash
uv run dojo test 44
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
