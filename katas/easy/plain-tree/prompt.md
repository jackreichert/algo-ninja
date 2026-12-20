# Plain tree

Build a binary tree of integers. The caller chooses where each child goes. Report the values in inorder and the height of any subtree.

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

Constructing a `PlainTree` creates one node with the given value and no children.

- `left(value)` and `right(value)` attach and return a new child on the requested side. If that side is occupied, raise `ValueError` and leave the tree unchanged.
- `inorder()` returns the values in the left subtree in inorder, then this node's value, then the values in the right subtree in inorder.
- `height()` returns the number of nodes on the longest path from this node down to a leaf. A leaf has height 1 and a missing subtree has height 0.

The tests read `solution.py` and reject `sorted`, `list.sort`, and `bisect`. The JavaScript tests read `solution.js` and reject `.sort` and `.toSorted`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

Start at 1. Add 2 on the left, and 4 on the left of 2. Add 3 on the right of 1. `inorder` returns `[4, 2, 1, 3]`. The height is 3.

A root 2 with left 5 and right 1 lists `[5, 2, 1]`. The height is 2.

## Constraints

- `left` and `right` are O(1).
- `inorder` and `height` are O(n).

## In the interview

Can two trees have the same inorder list but different heights? Give an example or explain why it is impossible.

```bash
uv run dojo test 41
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
