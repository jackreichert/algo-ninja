# Minimum heap

Implement an initially empty binary min-heap of integers. Each parent’s value must be less than or equal to each of its children’s values.

## Contract

```python
class MinHeap:
    def push(self, value: int) -> None: ...
    def pop(self) -> int: ...
    def peek(self) -> int: ...
    def size(self) -> int: ...
```

```javascript
export class MinHeap {
  push(value) {}
  pop() {}
  peek() {}
  size() {}
}
```

- `push(value)` adds one occurrence of the value.
- `peek()` returns the smallest value without removing it.
- `pop()` removes and returns one occurrence of the smallest value.
- `size()` returns the number of stored values, including duplicates.

On an empty heap, `pop()` and `peek()` raise `ValueError` in Python or throw `Error` in JavaScript. Equal values may come out in either order.

Store the heap in a list in level order, from left to right, starting at index 0.

The tests reject `heapq`, `sorted(` and `.sort(` in `solution.py`, and `.sort(` and `.toSorted(` in `solution.js`.

## Examples

Push 5, then 1, then 4. Calling `peek()` returns 1 and the size remains 3. Three calls to `pop()` return 1, 4 and 5 in that order.

## Constraints

- Each `push` and `pop` is O(log n). `peek` and `size` are O(1).
- Duplicate values are allowed.

## In the interview

Suppose each item has a unique ID and an integer priority. How would you support changing the priority of one specific item when several items share its old priority?

```bash
uv run dojo test 13
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
