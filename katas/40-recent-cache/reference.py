class _Node:
    def __init__(self, key: str, value: int):
        self.key = key
        self.value = value
        self.prev: _Node | None = None
        self.next: _Node | None = None


class RecentCache:
    def __init__(self, capacity: int) -> None:
        if capacity < 1:
            raise ValueError("capacity must be at least 1")
        self.capacity = capacity
        self._nodes: dict[str, _Node] = {}
        self._head = _Node("", 0)
        self._tail = _Node("", 0)
        self._head.next = self._tail
        self._tail.prev = self._head

    def get(self, key: str) -> int | None:
        node = self._nodes.get(key)
        if node is None:
            return None
        self._move_front(node)
        return node.value

    def put(self, key: str, value: int) -> None:
        node = self._nodes.get(key)
        if node is not None:
            node.value = value
            self._move_front(node)
            return
        if len(self._nodes) == self.capacity:
            oldest = self._tail.prev
            assert oldest is not None and oldest is not self._head
            self._unlink(oldest)
            del self._nodes[oldest.key]
        fresh = _Node(key, value)
        self._nodes[key] = fresh
        self._insert_front(fresh)

    def _move_front(self, node: _Node) -> None:
        self._unlink(node)
        self._insert_front(node)

    def _unlink(self, node: _Node) -> None:
        assert node.prev is not None and node.next is not None
        node.prev.next = node.next
        node.next.prev = node.prev

    def _insert_front(self, node: _Node) -> None:
        nxt = self._head.next
        assert nxt is not None
        node.prev = self._head
        node.next = nxt
        self._head.next = node
        nxt.prev = node
