# Doubly list

Build a doubly linked list of integers that supports insertion at either end, deletion by value and traversal in either direction.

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

Start with an empty list.

- `append(value)` adds a node at the back. `prepend(value)` adds one at the front.
- `delete(value)` removes only the first match from the front and returns true. If the value is absent, return false and leave the list unchanged.
- `to_list()` (`toList()`) returns the values from front to back.
- `to_reversed()` (`toReversed()`) returns the values from back to front by following previous links.

Both traversals return `[]` for an empty list and leave the list unchanged.

The tests read `solution.py` and `solution.js`, reject `deque`, and look for `prev` and `next`.

## Examples

Append 1, append 2, prepend 0. Forward is `[0, 1, 2]`. Backward is `[2, 1, 0]`. Delete 1 returns true. Forward is `[0, 2]`. Backward is `[2, 0]`.

## Constraints

- `append` and `prepend` are O(1).
- `delete` takes O(n) time to find a value. Removing a known node takes O(1).

## In the interview

Compare deleting by value with deleting through a handle to a node. Which work disappears? What should happen if the caller uses a handle after that node was removed?

```bash
uv run dojo test 37
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
