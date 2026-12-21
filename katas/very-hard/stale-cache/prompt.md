# Stale cache

Build a cache that evicts the key with the lowest use count. When several keys share that count, evict the one whose count was raised least recently.

Recent cache, kata 40, evicts the least recently used key. Here frequency wins first, and recency breaks the tie. `get` and `put` both count as a use. Updating a stored key does not grow the cache. A miss is `None`. A stored `0` is a hit. `StaleCache(capacity)` raises `ValueError` when `capacity < 1`. Keys are strings. Values are ints.

## Contract

```python
class StaleCache:
    def __init__(self, capacity: int) -> None: ...
    def get(self, key: str) -> int | None: ...
    def put(self, key: str, value: int) -> None: ...
```

```javascript
export class StaleCache {
  constructor(capacity) {}
  get(key) {}
  put(key, value) {}
}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`. In JavaScript, throw `Error` when Python raises `ValueError`.

## Examples

```python
cache = StaleCache(2)
cache.put("a", 1)
cache.put("b", 2)
cache.get("a") == 1
cache.put("c", 3)
cache.get("b") is None
cache.get("c") == 3
cache.put("d", 4)
cache.get("a") is None
cache.get("c") == 3
cache.get("d") == 4
```

After `get("a")`, `a` has been used twice and `b` once, so `put("c", 3)` evicts `b`, not the older key `a`. Later `a` and `c` both have count 2, and `a` was raised earlier, so `put("d", 4)` evicts `a`.

## Constraints

- Capacity is at least 1. A smaller capacity raises at construction.
- A miss returns `None` and changes nothing. A stored 0 is a real value.
- `put` on a stored key replaces the value, counts as a use, and does not evict.

## In the interview

Recent cache asks only when a key was last used. What second fact do you store when a rare key should leave before an old frequent one?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 99
```
