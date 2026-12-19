# Ring queue

Build a queue on a fixed list. The head and the tail wrap around the ends.

Row bands, kata 43, walks a tree one level at a time with a queue. This kata is that queue.

## Contract

```python
class RingQueue:
    def __init__(self, capacity: int) -> None: ...
    def enqueue(self, value: int) -> bool: ...
    def dequeue(self) -> int: ...
    def front(self) -> int: ...
    def size(self) -> int: ...
    def is_empty(self) -> bool: ...
    def is_full(self) -> bool: ...
```

```javascript
export class RingQueue {
  constructor(capacity) {}
  enqueue(value) {}
  dequeue() {}
  front() {}
  size() {}
  isEmpty() {}
  isFull() {}
}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript names are `isEmpty` and `isFull`.

`capacity` is the most values the queue can hold. A capacity below 1 raises `ValueError`. `enqueue` stores a value and returns true. It returns false when the queue is already full, and it leaves the queue unchanged. `dequeue` removes the oldest value and returns it. `front` returns the oldest value and leaves it in place. `size` is how many values are stored.

`dequeue` and `front` raise `ValueError` when the queue is empty.

The tests read `solution.py` and `solution.js` and reject `deque`. They also look for `%`, the wrap.

## Examples

Capacity 3. Enqueue 1, 2, and 3. Each returns true. Enqueue 4 returns false. Dequeue returns 1. Enqueue 4 returns true. Front is 2. Dequeue then returns 2, then 3, then 4.

## Constraints

- Every call is O(1).
- The list length stays equal to the capacity.

## In the interview

A full queue wraps around, then the caller asks to double its capacity. In what order would you copy the elements? Give a case where copying the backing array as-is breaks the next dequeue.

```bash
uv run dojo test 10
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
