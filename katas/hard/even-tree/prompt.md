# Even tree

Build a binary search tree that stays short. Insert, search, list the values in order, and report the height. You do not delete.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

An empty tree has height 0. A single node has height 1. A node's height is one more than the taller child.

Inserting a value already in the tree changes nothing.

After each insert the tree is a search tree, and it is balanced: every node's two child-heights differ by at most one. The height of the left child minus the height of the right child is the lean. A lean past 1 or below -1 is repaired at that node. When the heavy child leans the other way, repair the child first.

The tests read `solution.py` and reject `sorted`, `list.sort`, and `bisect`. The JavaScript tests read `solution.js` and reject `.sort` and `.toSorted`.

## Examples

Insert 1, then 2, then 3. The height is 2, and the inorder list is `[1, 2, 3]`. The same height holds for 3, 2, 1 and for 3, 1, 2 and for 1, 3, 2.

Insert 1 through 7. The inorder list is `[1, 2, 3, 4, 5, 6, 7]` and the height is 3.

## Constraints

- Up to a few thousand inserts.
- Each insert, search, and height read is O(log n). The inorder list is O(n).

## In the interview

Delete is the follow-up. Which of the four imbalance shapes is the one you cannot fix by replacing the deleted node with its inorder neighbor?

```bash
uv run dojo test 45
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
