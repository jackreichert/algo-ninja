from __future__ import annotations


class _Node:
    def __init__(self, value: int | None = None) -> None:
        self.value = value
        self.prev: _Node | None = None
        self.next: _Node | None = None


class DoublyList:
    def __init__(self) -> None:
        self._head = _Node()
        self._tail = _Node()
        self._head.next = self._tail
        self._tail.prev = self._head

    def append(self, value: int) -> None:
        self._link_before(self._tail, value)

    def prepend(self, value: int) -> None:
        self._link_before(self._head.next, value)

    def delete(self, value: int) -> bool:
        node = self._head.next
        while node is not self._tail:
            if node.value == value:
                self._unlink(node)
                return True
            node = node.next
        return False

    def to_list(self) -> list[int]:
        values: list[int] = []
        node = self._head.next
        while node is not self._tail:
            values.append(node.value)
            node = node.next
        return values

    def to_reversed(self) -> list[int]:
        values: list[int] = []
        node = self._tail.prev
        while node is not self._head:
            values.append(node.value)
            node = node.prev
        return values

    def _link_before(self, node: _Node, value: int) -> None:
        previous = node.prev
        created = _Node(value)
        created.prev = previous
        created.next = node
        previous.next = created
        node.prev = created

    def _unlink(self, node: _Node) -> None:
        previous = node.prev
        nxt = node.next
        previous.next = nxt
        nxt.prev = previous
