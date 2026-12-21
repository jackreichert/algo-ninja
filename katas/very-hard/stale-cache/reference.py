class StaleCache:
    def __init__(self, capacity: int) -> None:
        if capacity < 1:
            raise ValueError("capacity must be at least 1")
        self.capacity = capacity
        self._values: dict[str, int] = {}
        self._freq: dict[str, int] = {}
        self._buckets: dict[int, dict[str, None]] = {}
        self._min_freq = 0

    def _touch(self, key: str) -> None:
        freq = self._freq[key]
        bucket = self._buckets[freq]
        del bucket[key]
        if not bucket:
            del self._buckets[freq]
            if self._min_freq == freq:
                self._min_freq += 1
        raised = freq + 1
        self._freq[key] = raised
        self._buckets.setdefault(raised, {})[key] = None

    def get(self, key: str) -> int | None:
        if key not in self._values:
            return None
        self._touch(key)
        return self._values[key]

    def put(self, key: str, value: int) -> None:
        if key in self._values:
            self._values[key] = value
            self._touch(key)
            return
        if len(self._values) >= self.capacity:
            bucket = self._buckets[self._min_freq]
            evict = next(iter(bucket))
            del bucket[evict]
            if not bucket:
                del self._buckets[self._min_freq]
            del self._values[evict]
            del self._freq[evict]
        self._values[key] = value
        self._freq[key] = 1
        self._buckets.setdefault(1, {})[key] = None
        self._min_freq = 1
