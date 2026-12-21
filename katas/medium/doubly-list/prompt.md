# Doubly list

Build a doubly linked list of integers. Support insertion at either end, deletion by value, and a walk in either direction.

## What you are building

A new list is empty. It has no front and no back.

Each stored integer lives in a node. The node has the integer, a link to the node before it, and a link to the node after it. Call those links `prev` and `next`. At the front, `prev` is empty. At the back, `next` is empty.

```text
None <- 0 <-> 1 <-> 2 -> None
```

Here the front is `0` and the back is `2`. From `1` you can step to `0` or to `2` without starting over.

- `append(value)` adds a node at the back.
- `prepend(value)` adds a node at the front.
- `delete(value)` walks from the front and removes only the first node whose value matches. It returns true. Later copies of that value stay. If the value is absent, return false and leave the list unchanged.
- `to_list()` (`toList()`) returns the values from front to back.
- `to_reversed()` (`toReversed()`) returns the values from back to front by following `prev`. It does not remove nodes.

Both walks return `[]` for an empty list.

Deleting the only remaining node leaves the list empty. The front and the back are both gone. A later `prepend` or `append` must work on that empty list. Deleting a missing value after that still returns false.

Deleting the back node of a longer list leaves the new back with an empty `next`. A backward walk from that new back still reaches the front.

The tests read `solution.py` and `solution.js`. They reject `deque`. They look for `prev` and `next`. Write the nodes.

## Contract

```python
class DoublyList:
    def append(self, value: int) -> None: ...
    def prepend(self, value: int) -> None: ...
    def delete(self, value: int) -> bool: ...
    def to_list(self) -> list[int]: ...
    def to_reversed(self) -> list[int]: ...
```

```javascript
export class DoublyList {
  append(value) {}
  prepend(value) {}
  delete(value) {}
  toList() {}
  toReversed() {}
}
```

## Examples

Append `1`, append `2`, prepend `0`. Forward is `[0, 1, 2]`. Backward is `[2, 1, 0]`. Delete `1` returns true. Forward is `[0, 2]`. Backward is `[2, 0]`.

Append `1`, append `1`, append `2`. The first delete of `1` removes only the front copy. Forward is `[1, 2]`. Backward is `[2, 1]`. Delete `1` again. Forward is `[2]`. Delete `2`. Both walks are `[]`. Delete `2` again and the result is false. Prepend `3`, then append `4`. Forward is `[3, 4]`. Backward is `[4, 3]`. Delete `4`. Forward is `[3]`. Backward is `[3]`.

A new list walks to `[]` in both directions. Delete `1` returns false. Prepend `5`. Both walks are `[5]`.

Append `1`, delete it, then prepend `2` and append `3`. Forward is `[2, 3]`. Backward is `[3, 2]`.

## Constraints

- `append` and `prepend` are O(1).
- `delete` takes O(n) time to find a value. Removing a node you already hold is O(1), because that node can reach the node before it and the node after it.

## In the interview

Compare deleting by value with deleting through a handle to a node. Which work disappears? What should happen if the caller uses a handle after that node was removed?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 37
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
