# Walkthrough: Stale cache

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: evict the lowest frequency, and on a tie the key whose frequency was raised least recently.

### Gotchas

- Evicting the least recently inserted key, ignoring frequency, removes `a` when `c` arrives. `b` is the rare key.
- Treating a stored 0 as a miss, or growing the cache when `put` replaces a value, breaks the contract.

## 2. The solutions

### Slow version

On each eviction, scan every stored key and pick the lowest count, then the oldest raise time. That is correct and linear in the capacity.

### Insight

Keep a bucket for each count, ordered by when the count last changed. Remember the lowest count that still has keys. A use deletes the key from its old bucket and appends it to the next bucket. Eviction takes the first key of the lowest bucket. A brand-new key starts at count 1, which becomes the new minimum.

### Walk capacity 2

- `put a 1`, `put b 2`. Both count 1. `a` is older.
- `get a` returns 1 and moves `a` to count 2.
- `put c 3` evicts `b`. `get c` moves `c` to count 2.
- `put d 4` evicts `a`, the older count-2 key. `get a` misses. `c` and `d` remain.

### Cost

Each `get` and `put` touches a constant number of bucket links, plus the stored keys.

## 3. The code

```python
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
```

## Follow-ups

What should `put` do when the key is already stored and the cache is full?

How does the eviction change if a `get` that misses should also count as a use?
