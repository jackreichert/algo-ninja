# Minimum heap

Build a minimum heap. The smallest value is always the one you can read or remove.

Heap sort, kata 61, empties this heap.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`push` adds a value. `peek` returns the smallest value and leaves it in place. `pop` removes the smallest value and returns it. `size` is the number of values still in the heap.

`pop` and `peek` raise `ValueError` when the heap is empty. Equal values may come out in either order.

Store the heap in a list. The children of index `i` are `2i + 1` and `2i + 2`. The parent of index `i` is `(i - 1) // 2`.

The tests read `solution.py` and reject `heapq`, `sorted`, and `list.sort`. The JavaScript tests read `solution.js` and reject `.sort` and `.toSorted`.

## Examples

Push 5, then 1, then 4. Peek is 1. Pop returns 1, then 4, then 5.

## Constraints

- Each `push` and `pop` is O(log n). `peek` and `size` are O(1).
- Duplicate values are allowed.

## In the interview

A caller needs to lower the priority of an existing item. How would you locate it quickly and keep that lookup correct after swaps? Consider two items with equal priorities.

```bash
uv run dojo test 13
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
