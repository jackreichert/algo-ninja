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
