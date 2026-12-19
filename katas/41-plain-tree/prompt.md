# Plain tree

Build a binary tree. Each node holds an integer and up to two children.

Leaf totals, kata 42, walks this tree from the root to each leaf. Row bands, kata 43, walks it one level at a time.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`left` adds a left child with that value and returns the child. `right` does the same on the right. The caller uses the returned child to keep attaching. A second call on a side that already has a child raises `ValueError` and leaves the tree unchanged.

`inorder` lists the left subtree, then this value, then the right subtree. `height` is 1 for a node with no children. A node's height is one more than its taller child. A missing child has height 0.

The tests read `solution.py` and reject `sorted`, `list.sort`, and `bisect`. The JavaScript tests read `solution.js` and reject `.sort` and `.toSorted`.

## Examples

Start at 1. Add 2 on the left, and 4 on the left of 2. Add 3 on the right of 1. `inorder` returns `[4, 2, 1, 3]`. The height is 3.

A root 2 with left 5 and right 1 lists `[5, 2, 1]`. The height is 2.

## Constraints

- `left` and `right` are O(1).
- `inorder` and `height` are O(n).

## In the interview

Leaf totals sums every root-to-leaf path. What does that walk record that `inorder` throws away? A second `left` on a node that already has one: what should happen to the child that was already there?

```bash
uv run dojo test 41
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
