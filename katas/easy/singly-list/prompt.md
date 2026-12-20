# Singly list

Implement an initially empty singly linked list of integers. Each node stores a value and a `next` link. Keep track of the first and last nodes.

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

- `append(value)` adds a node at the back.
- `prepend(value)` adds a node at the front.
- `delete(value)` removes only the first matching node and returns true. If no node matches, return false and leave the list unchanged.
- `to_list()` (`toList()` in JavaScript) returns the values in order from front to back, or `[]` for an empty list.

The tests require `next` and reject `deque` in `solution.py` and `solution.js`.

## Examples

Append 1, append 2, then prepend 0. The list contains `[0, 1, 2]`. Calling `delete(1)` returns true and leaves `[0, 2]`. Calling `delete(9)` returns false and leaves `[0, 2]` unchanged.

## Constraints

- `append` and `prepend` are O(1).
- `delete` and `to_list` are O(n).

## In the interview

How would you test that the list can be reused after deleting its only node? What other deletions could affect a later append?

```bash
uv run dojo test 11
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
