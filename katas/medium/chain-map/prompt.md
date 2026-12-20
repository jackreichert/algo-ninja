# Chain map

Implement an initially empty hash map from string keys to integer values. Different keys must remain independent even when they hash to the same bucket.

## Contract

```python
class ChainMap:
    def put(self, key: str, value: int) -> None: ...
    def get(self, key: str) -> int: ...
    def delete(self, key: str) -> None: ...
    def has(self, key: str) -> bool: ...
    def size(self) -> int: ...
```

```javascript
export class ChainMap {
  put(key, value) {}
  get(key) {}
  delete(key) {}
  has(key) {}
  size() {}
}
```

- `put(key, value)` adds a key or replaces its value. Replacing a value leaves the size unchanged.
- `get(key)` returns the stored value.
- `delete(key)` removes the key and its value.
- `has(key)` returns true exactly when the key is present.
- `size()` returns the number of distinct keys currently stored.

An empty string is a valid key. For a missing key, `get` and `delete` raise `KeyError` in Python or throw `Error` in JavaScript.

Store the pairs in a list of buckets. You choose the initial number of buckets. The map must grow without losing existing entries.

The tests reject `dict`, `{}` and `defaultdict` in `solution.py`, and `new Map` and `new WeakMap` in `solution.js`.

## Examples

After `put("a", 1)` and `put("b", 2)`, `get("a")` returns 1. Calling `put("a", 3)` changes that result to 3 while the size stays 2. After `delete("b")`, `has("b")` is false and the size is 1.

## Constraints

- Aim for O(1) average time per operation as the map grows.

## In the interview

Suppose all keys land in one bucket. How does that affect lookup time? Would increasing the bucket count always help?

```bash
uv run dojo test 12
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
