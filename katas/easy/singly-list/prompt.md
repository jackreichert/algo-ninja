# Singly list

Build an empty list of integers, one node at a time. Each node points only forward.

## What is stored

A node stores two things: an integer, and a `next` link. The link is empty, or it is another node. There is no link back to the previous node.

The list is those nodes joined by `next`. The front is the first node. Follow `next` to walk toward the back. The back is the last node. Its `next` is empty. You keep track of both the front and the back. A new list has neither.

```text
front                back
  0 ----> 1 ----> 2 ----> empty
```

The order is the order of the links, from front to back. It is not numeric order.

`append` adds a node after the back, and that new node becomes the back. `prepend` adds a node before the front, and that new node becomes the front. On an empty list, the new node is both front and back.

`delete` removes only the first node whose value matches. Later duplicates stay. It returns true when it removes a node. It returns false when no node matches, and the list stays as it was. That includes a delete on an empty list.

Deleting the front makes the following node the front. If there was no following node, the list is empty again. Deleting the back makes the node before it the back. Deleting the only node clears both the front and the back. A later append or prepend must work on that empty list. An append after a deleted back must attach to the node that is now last, not to the node you removed.

`to_list` returns the values from front to back, or `[]` when the list is empty. It does not remove nodes.

The tests read `solution.py` and `solution.js`. They require the text `next`. They reject `deque`.

## Contract

```python
class SinglyList:
    def append(self, value: int) -> None: ...
    def prepend(self, value: int) -> None: ...
    def delete(self, value: int) -> bool: ...
    def to_list(self) -> list[int]: ...
```

```javascript
export class SinglyList {
  append(value) {}
  prepend(value) {}
  delete(value) {}
  toList() {}
}
```

`to_list` is `toList` in JavaScript. Python uses `True` and `False`. JavaScript uses `true` and `false`.

## Examples

Append `1`, append `2`, then prepend `0`. The list is `[0, 1, 2]`. `delete(1)` returns true and leaves `[0, 2]`. `delete(9)` returns false and leaves `[0, 2]`.

Append `1`, append `1`, append `2`. The first `delete(1)` returns true and leaves `[1, 2]`. The second `1` is still there. `delete(2)` returns true and leaves `[1]`. Append `3` and the list is `[1, 3]`. Delete `1`, and `[3]` remains. Delete `3`, and the list is `[]`. `delete(3)` then returns false.

A new list has `to_list` of `[]`. `delete(1)` returns false. Prepend `5`, and the list is `[5]`. Append `6`, and the list is `[5, 6]`.

Append `1`, append `2`, delete `2`. The back was the node you removed. Append `3`. The list is `[1, 3]`.

Append `1`, then delete that only node. The list is empty. Prepend `2`, then append `3`. The list is `[2, 3]`. Delete `2`. Append `4`. The list is `[3, 4]`.

## Constraints

- `append` and `prepend` are O(1).
- `delete` and `to_list` are O(n).

## In the interview

How would you test that the list can be reused after deleting its only node? What other deletions could affect a later append?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 11
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
