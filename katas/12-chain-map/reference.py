class ChainMap:
    def __init__(self) -> None:
        self._slots = 8
        self._size = 0
        self._buckets: list[list[tuple[str, int]]] = [[] for _ in range(self._slots)]

    def put(self, key: str, value: int) -> None:
        self._place(key, value)
        if self._size * 4 > self._slots * 3:
            self._grow()

    def get(self, key: str) -> int:
        for stored, value in self._buckets[self._index(key)]:
            if stored == key:
                return value
        raise KeyError(key)

    def delete(self, key: str) -> None:
        bucket = self._buckets[self._index(key)]
        for index, (stored, _) in enumerate(bucket):
            if stored == key:
                del bucket[index]
                self._size -= 1
                return
        raise KeyError(key)

    def has(self, key: str) -> bool:
        return any(stored == key for stored, _ in self._buckets[self._index(key)])

    def size(self) -> int:
        return self._size

    def _place(self, key: str, value: int) -> None:
        bucket = self._buckets[self._index(key)]
        for index, (stored, _) in enumerate(bucket):
            if stored == key:
                bucket[index] = (key, value)
                return
        bucket.append((key, value))
        self._size += 1

    def _grow(self) -> None:
        pairs = [pair for bucket in self._buckets for pair in bucket]
        self._slots *= 2
        self._buckets = [[] for _ in range(self._slots)]
        self._size = 0
        for key, value in pairs:
            self._place(key, value)

    def _index(self, key: str) -> int:
        total = 0
        for char in key:
            total = (total * 33 + ord(char)) % self._slots
        return total
