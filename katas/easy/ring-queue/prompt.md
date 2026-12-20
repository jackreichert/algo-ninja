# Ring queue

Build a queue in a list that has one slot for each value it can hold. The list does not grow. When the oldest value leaves, the ones still waiting stay where you wrote them. Nothing slides down to close the gap.

The slots form a circle. After the last slot, the next slot is the first slot again. A new value sits in a free slot, and that free slot may be back at the beginning while older values are still sitting further along. That return to the beginning is the wrap.

Values leave in the order they arrived, even after a wrap. A queue of capacity 1 is full after one successful enqueue and empty again after one dequeue.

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

`is_empty` (JavaScript `isEmpty`) returns true when no values are waiting. `is_full` (JavaScript `isFull`) returns true when every slot is taken.

`capacity` is the most values the queue can hold. A capacity below 1 raises `ValueError`. `enqueue` stores a value and returns true. It returns false when the queue is already full, and it leaves the queue unchanged. `dequeue` removes the oldest value and returns it. `front` returns the oldest value and leaves it in place. `size` is how many values are stored.

`dequeue` and `front` raise `ValueError` when the queue is empty.

Use the `%` operator for wrapping. Do not use a built-in `deque`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

Capacity 3. Enqueue 1, then 2, then 3. Each returns true. Every slot is taken, so enqueue 4 returns false.

Dequeue returns 1. That is the value that arrived first. 2 and 3 are still waiting, in the slots where you put them.

Enqueue 4 returns true. There is no fourth slot. 4 sits in a slot the list already has, back toward the beginning, while 2 and 3 have not moved. Front is 2, because 2 has now been waiting the longest. Dequeue then returns 2, then 3, then 4.

## Constraints

- Every call is O(1).
- The list length stays equal to the capacity.

## In the interview

A full queue wraps around, then the caller asks to double its capacity. In what order would you copy the elements? Give a case where copying the backing array as-is breaks the next dequeue.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 10
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
