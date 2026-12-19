from __future__ import annotations


class Node:
    def __init__(self, value: int, nxt: Node | None = None) -> None:
        self.value = value
        self.next = nxt


class SinglyList:
    def __init__(self) -> None:
        self._head: Node | None = None
        self._tail: Node | None = None

    def append(self, value: int) -> None:
        node = Node(value)
        # An empty list has no tail. The new node is both ends.
        if self._tail is None:
            self._head = node
            self._tail = node
            return
        self._tail.next = node
        self._tail = node

    def prepend(self, value: int) -> None:
        node = Node(value, self._head)
        self._head = node
        # The new node is the only node, so it is the tail as well.
        if self._tail is None:
            self._tail = node

    def delete(self, value: int) -> bool:
        previous = None
        current = self._head
        while current is not None:
            if current.value == value:
                # The first node has no previous node. The head itself has to move.
                if previous is None:
                    self._head = current.next
                else:
                    previous.next = current.next
                # The deleted node was the tail. The next append has to chain off the node before it.
                if current is self._tail:
                    self._tail = previous
                return True
            previous = current
            current = current.next
        return False

    def to_list(self) -> list[int]:
        values: list[int] = []
        current = self._head
        while current is not None:
            values.append(current.value)
            current = current.next
        return values
