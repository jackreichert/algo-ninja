# Walkthrough: Ring queue

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A queue with a fixed capacity. Enqueue at one end, dequeue at the other, and both ends wrap when they pass the last slot.

### Gotchas

- Treating head == tail as both empty and full. Store a size, or leave one slot unused and document which state that represents.
- Advancing the head without a modulo. The index walks off the list.
- Dequeue that shifts every later item. That copy is O(n). The ring keeps the cost at one index update.
- Returning false from an empty dequeue. This kata raises `ValueError`, matching the other worksheets. A full enqueue returns false.
- Forgetting that front leaves the value in the queue.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

A list with `append` and `pop(0)`. Dequeue shifts every later item. That is O(n). It also grows without a capacity.

### Insight

The items live in a list whose length is the capacity. `head` is the index of the oldest value. `size` is how many values are stored. The next free slot is `(head + size) modulo capacity`.

The count is what makes empty and full different. Size 0 is empty. Size equal to capacity is full. Head and tail alone collide on those two states unless you leave one slot unused.

Enqueue on a full queue returns false. Dequeue and front on an empty queue raise `ValueError`.

### Walk capacity 3

- Enqueue 1, 2, 3. The list is `[1, 2, 3]`. Head is 0. Size is 3. The next enqueue returns false.
- Dequeue returns 1. Head is 1. Size is 2. The list still holds a stale 1 in slot 0.
- Enqueue 4. The write index is `(1 + 2) modulo 3`, which is 0. The list is `[4, 2, 3]`. Size is 3.
- Front reads index 1, which is 2. Size stays 3.
- Dequeue returns 2, then 3, then 4. Head wraps from 2 to 0 when 3 leaves. After 4 leaves, the size is 0.

A later enqueue uses head and size again. The stale slots do not matter, because size says which slots are live.

### Cost

- Time: O(1) for every call.
- Memory: O(capacity) for the list. The queue does not allocate on enqueue.

## 3. The code

Write this version on the sheet.

### Best solution

```python
class RingQueue:
    def __init__(self, capacity: int) -> None:
        if capacity < 1:
            raise ValueError("capacity")
        self._items = [0] * capacity
        self._head = 0
        self._size = 0
        self._capacity = capacity

    def enqueue(self, value: int) -> bool:
        if self._size == self._capacity:
            return False
        tail = (self._head + self._size) % self._capacity
        self._items[tail] = value
        self._size += 1
        return True

    def dequeue(self) -> int:
        if self._size == 0:
            raise ValueError("empty")
        value = self._items[self._head]
        self._head = (self._head + 1) % self._capacity
        self._size -= 1
        return value

    def front(self) -> int:
        if self._size == 0:
            raise ValueError("empty")
        return self._items[self._head]

    def size(self) -> int:
        return self._size

    def is_empty(self) -> bool:
        return self._size == 0

    def is_full(self) -> bool:
        return self._size == self._capacity
```

This is the same code as `reference.py`.

## Follow-ups

- Implement the same queue by wasting one slot, with no size field. How do you tell empty from full?
- A ring that also pushes and pops at the front. Which second index do you add?
- Capacity 1. Walk enqueue, a rejected enqueue, dequeue, and enqueue again.

## Close the interview

"The list is fixed at the capacity. Head is the oldest slot. Size says how many slots are live, so empty and full stay distinct. The next write is head plus size, modulo the capacity."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
