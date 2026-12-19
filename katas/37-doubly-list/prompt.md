# Doubly list

Build a doubly linked list. Each real node knows the node before it and the node after it.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript names are `toList` and `toReversed`.

`append` adds a value at the back. `prepend` adds a value at the front. `delete` removes the first node whose value matches and returns true. It returns false when no node matches. `to_list` walks forward. `to_reversed` walks backward through the previous links, from the back to the front.

Empty links are part of the structure. A sentinel before the first value and a sentinel after the last value keep the end cases in one code path. Kata 40 uses this list inside a cache. This kata is the list.

The tests read `solution.py` and `solution.js`, reject `deque`, and look for `prev` and `next`.

## Examples

Append 1, append 2, prepend 0. Forward is `[0, 1, 2]`. Backward is `[2, 1, 0]`. Delete 1 returns true. Forward is `[0, 2]`. Backward is `[2, 0]`.

## Constraints

- `append` and `prepend` are O(1).
- `delete` of a known node is O(1). This contract searches by value, so that search is O(n). The unlink itself rewires two links.

## In the interview

Compare deleting by value with deleting through a handle to a node. Which work disappears? What should happen if the caller uses a handle after that node was removed?

```bash
uv run dojo test 37
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
