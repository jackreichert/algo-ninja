# Recent cache

Build a fixed-capacity cache. When a new key needs space, evict the key whose most recent use was longest ago.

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

Start empty. The capacity limits the number of distinct keys. Raise `ValueError` at construction if `capacity < 1`.

- `get(key)` returns the stored value and makes that key the most recently used. A miss returns `None` and changes nothing.
- `put(key, value)` stores the value and makes the key the most recently used. Updating an existing key replaces its value without evicting anything. Inserting a new key into a full cache evicts the least recently used key first.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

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

- Keys are strings. Values are integers.
- Aim for O(1) average time on both `get` and `put`.

## In the interview

A cache now limits total bytes instead of the number of entries. What happens when one update doubles the size of an existing entry? Revisit the worst-case cost of a write.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 40
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
