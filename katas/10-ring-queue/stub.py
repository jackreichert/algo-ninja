"""Worksheet for ring-queue. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class RingQueue:
    def __init__(self, capacity: int) -> None:
        raise NotImplementedError

    def enqueue(self, value: int) -> bool:
        raise NotImplementedError

    def dequeue(self) -> int:
        raise NotImplementedError

    def front(self) -> int:
        raise NotImplementedError

    def size(self) -> int:
        raise NotImplementedError

    def is_empty(self) -> bool:
        raise NotImplementedError

    def is_full(self) -> bool:
        raise NotImplementedError
