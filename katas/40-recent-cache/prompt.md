# Recent cache

Design a cache with a fixed capacity. A `get` returns the value for a key, or `None` when the key is absent. A `put` stores a value under a key.

When the cache is full and the key is new, evict the least recently used key.

Both `get` and `put` count as use. Updating a key that is already present replaces the value and makes that key the most recently used. It does not grow the cache.

## Contract

```python
class RecentCache:
    def __init__(self, capacity: int) -> None: ...
    def get(self, key: str) -> int | None: ...
    def put(self, key: str, value: int) -> None: ...
```

```javascript
export class RecentCache {
  constructor(capacity) {}

  get(key) {}

  put(key, value) {}
}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Raise `ValueError` when `capacity < 1`.

Aim for O(1) average time on `get` and `put`.

## Example

```python
cache = RecentCache(2)
cache.put("a", 1)
cache.put("b", 2)
cache.get("a")        # 1, and "a" is now the most recent
cache.put("c", 3)     # evicts "b"
cache.get("b")        # None
cache.get("a")        # 1
cache.get("c")        # 3
```

## Constraints

- Capacity is at least 1 in normal use.
- Keys are strings. Values are integers.
- The number of operations can be large. A linear scan of the cache on every call will show up.

## In the interview

A cache now limits total bytes instead of the number of entries. What happens when one update doubles the size of an existing entry? Revisit the worst-case cost of a write.

```bash
uv run dojo test 40
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
