# Chain map

Build an empty map from string keys to integer values. Keys that land in the same bucket stay independent.

## What is stored

A map stores pairs. Each pair is one string key and one integer value. Lookup is by the key, not by a position in line.

You keep a list of buckets. You choose how many buckets to start with. A hash turns a key into a bucket number. The same key always picks the same bucket. Two different keys may pick the same bucket.

Each bucket holds the pairs that picked it. A shared bucket is not a reason to drop one of them. `get`, `has`, and `delete` must tell the pairs apart by the key itself.

`put` adds a key, or replaces the value of a key that is already there. A new key increases the size by 1. A replacement leaves the size unchanged and does not affect any other key.

`get` returns the integer stored for that key. `has` is true exactly when the key is present. `delete` removes that pair. `size` is the number of distinct keys still stored, not a total of the values.

A missing key makes `get` and `delete` raise `KeyError` in Python or throw `Error` in JavaScript. The map stays as it was. `has` on a missing key returns false and does not raise.

An empty string is a real key. It is not the same as a missing key. A stored `0` is a real value. `has` is true for that key. `0` does not mean missing.

The key `"__proto__"` is an ordinary string. Its characters do not make it special. You can store `0` under it, delete it, and store a new value later.

The map must accept more keys than the bucket count you started with. Growing the bucket list must not drop a pair or change its value. After the buckets change, `get` still finds each key that is still stored.

The tests read `solution.py` and reject `dict`, `{}`, and `defaultdict`. The tests read `solution.js` and reject `new Map` and `new WeakMap`.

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

Python uses `True` and `False`. JavaScript uses `true` and `false`.

## Examples

`put("a", 1)`, then `put("b", 2)`. `get("a")` returns `1`. `size` is `2`. `put("a", 3)` changes `get("a")` to `3`. `size` stays `2`. `delete("b")` leaves `has("b")` false and `size` at `1`.

A new map has `size` `0`. `has("a")` is false. `get("a")` raises. `delete("a")` raises. `size` is still `0`.

`put("", 5)`. `get("")` returns `5`, and `has("")` is true. `delete("")` leaves `has("")` false.

Put `"k0"` through `"k39"` with values `0` through `39`. `put("k0", 100)` leaves `size` at `40`, `get("k0")` at `100`, and `get("k39")` at `39`. `delete("k20")` leaves `has("k20")` false and `size` at `39`. `get("k20")` raises. `put("k20", 7)` makes `get("k20")` return `7` and `size` return `40`.

`put("__proto__", 0)`. `has("__proto__")` is true. `delete("__proto__")` makes `has` false. `put("__proto__", 3)` makes `get` return `3` and `size` return `1`.

## Constraints

- Aim for O(1) average time per operation as the map grows.

## In the interview

Suppose all keys land in one bucket. How does that affect lookup time? Would increasing the bucket count always help?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 12
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
