# Recent cache

Build a fixed-capacity cache. When a new key needs a free slot and none is left, remove the key you have gone longest without using.

## What a use is

The capacity is the maximum number of distinct keys stored at once. It is not a limit on how many times you may call `put`.

A new cache is empty. `RecentCache(capacity)` raises `ValueError` when `capacity < 1`. In JavaScript, throw `Error`, and use `null` for `None`.

A key is used when `put` stores it, when `put` replaces its value, or when `get` finds it. The key you used last is the most recent. The key you have gone longest without using is the least recent.

- `get(key)` on a stored key returns the stored integer and makes that key the most recent.
- `get(key)` on a missing key returns `None` and changes nothing. It does not count as a use. An empty cache misses too.
- A stored `0` is a real value. It is a hit, not a miss. Getting it returns `0` and makes the key most recent. Only a key that is not in the cache misses.
- `put(key, value)` on a key that is already stored replaces the integer, makes that key the most recent, and does not remove any key. The number of keys stays the same.
- `put(key, value)` on a new key stores it and makes it the most recent. If the cache is already full, remove the least recent key first, then store the new one.

The removal order is by last use. It is not the order of first insertion, once a later `get` or `put` has touched an older key.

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

## Examples

```python
cache = RecentCache(2)
cache.put("a", 1)
cache.put("b", 2)
cache.get("a")        # 1. "a" is now the most recent. "b" is the least recent.
cache.put("c", 3)     # removes "b"
cache.get("b")        # None
cache.get("a")        # 1
cache.get("c")        # 3
```

Skip that `get("a")` and `"a"` is still the least recent. The new key would remove `"a"`, not `"b"`. Last use decides. First insertion does not, once a later use has touched an older key.

Capacity `1` stores `"a"`, then `put("b", 2)` removes `"a"`. `get("a")` is `None`. `get("b")` is `2`. A `get` on an empty cache returns `None`.

Put `"a"` as `1` and `"b"` as `2`. Put `"a"` again as `3`. The update makes `"a"` most recent and removes nobody. Then `put("c", 4)` removes `"b"`. `get("b")` is `None`. `get("a")` is `3`. `get("c")` is `4`.

Put `"a"` as `0`, then `"b"` as `1`. `get("a")` returns `0` and makes `"a"` most recent. `put("c", 2)` removes `"b"`. `get("b")` is `None`. `get("a")` is still `0`.

`RecentCache(0)` and `RecentCache(-2)` raise.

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
