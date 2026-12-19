# Singly list

Build a singly linked list. Each value lives in a node. The node stores the value and the next node.

Reverse relay, kata 36, rewires this node. This kata builds the list.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript name is `toList`.

`append` adds a value at the back. `prepend` adds a value at the front. `delete` removes the first node whose value matches and returns true. It returns false when no node matches. `to_list` walks from the first node through `next`.

The list remembers the first node and the last node, so both ends are O(1).

The tests read `solution.py` and `solution.js`, reject `deque`, and look for `next`.

## Examples

Append 1, append 2, prepend 0. Forward is `[0, 1, 2]`. Delete 1 returns true. Forward is `[0, 2]`. Delete 9 returns false. Forward is still `[0, 2]`.

## Constraints

- `append` and `prepend` are O(1).
- `delete` and `to_list` are O(n).

## In the interview

Compare remembering the last node with walking from the first node on every append. After `delete` removes the last node, which mark has to move, and what does the next append do if you leave it?

```bash
uv run dojo test 11
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
