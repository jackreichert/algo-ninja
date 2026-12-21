# Ring queue

Build a queue in a fixed list. Values leave in the order they arrived. The list does not grow, and the values that are still waiting do not slide over to close a gap.

## What is stored

The list has one slot per value the queue can hold. That count is the capacity. The list length stays equal to the capacity for the life of the queue.

The slots form a circle. After the last slot, the next slot is the first slot again. A new value is written into a free slot. That free slot may be back at the beginning while older values still sit further along. That return to the beginning is the wrap. Nothing already stored moves when you write it.

This is not a stack. The value that has been waiting the longest leaves first, even after a wrap. The value added most recently leaves last.

`enqueue` stores a value and returns true. When every slot is already taken, it returns false and leaves the queue unchanged. The oldest value stays the oldest. A failed enqueue does not replace it.

`dequeue` removes the oldest value and returns it. `front` returns the oldest value and leaves it stored. `size` is how many values are stored, not the capacity.

`is_empty` is true when no values are waiting. `is_full` is true when `size` equals the capacity. A capacity of 1 is full after one successful enqueue and empty again after one dequeue.

`capacity` below 1 is invalid. That includes `0` and negative numbers. Raise `ValueError` in Python or throw `Error` in JavaScript. `dequeue` and `front` raise the same way when the queue is empty.

The tests read `solution.py` and `solution.js`. They require a `%` sign, used to wrap indexes. They reject `deque`.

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

`is_empty` is `isEmpty` in JavaScript. `is_full` is `isFull`. Python uses `True` and `False`. JavaScript uses `true` and `false`.

## Examples

Capacity 3. Enqueue `1`, then `2`, then `3`. Each returns true. The queue is full, so enqueue `4` returns false.

```text
slots:  [1] [2] [3]
leave next: 1
```

Dequeue returns `1`. That is the value that arrived first. `2` and `3` stay in the slots where you wrote them.

Enqueue `4` returns true. There is no fourth slot. `4` sits in a slot the list already has, back at the beginning. `2` and `3` have not moved.

```text
slots:  [4] [2] [3]
leave next: 2
```

`front` is `2`. `size` is `3`. Dequeue then returns `2`, then `3`, then `4`. The queue is empty.

Capacity 1. Enqueue `8` returns true and the queue is full. Enqueue `9` returns false. `front` is still `8`. Dequeue returns `8`. The queue is empty. `front` raises. `dequeue` raises. Enqueue `9` returns true. `front` is `9` and `size` is `1`.

The same capacity, with `0` stored: a second enqueue returns false, and `front` is still `0`. Dequeue returns `0`. Enqueue `2` returns true, and `front` is `2`.

`RingQueue(0)` raises. `RingQueue(-2)` raises. A new queue of capacity 2 is empty, and `dequeue` raises.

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
