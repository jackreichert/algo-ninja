# Chain map

Build a hash map. Keys are strings. Values are integers. You choose the buckets.

First unique, kata 24, and pair sum, kata 25, spend a map. This kata builds one.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `KeyError`.

`put` stores a pair. A second `put` for the same key replaces the value and leaves the size unchanged. `get` returns the stored value. `delete` removes the key. `has` reports whether the key is present. `size` is the number of stored keys.

`get` and `delete` raise `KeyError` when the key is absent. The empty string is a valid key.

Use a list of buckets. Each bucket holds the pairs that hash to that slot. Grow the bucket list when it gets crowded, and place every pair again.

The tests read `solution.py` and reject `dict`, `{}`, and `defaultdict`. The JavaScript tests read `solution.js` and reject `new Map` and `new WeakMap`.

## Examples

Put `"a"` at 1 and `"b"` at 2. Get `"a"` returns 1. Put `"a"` at 3. Get `"a"` returns 3, and the size is still 2. Delete `"b"`. `has("b")` is false, and the size is 1.

## Constraints

- Aim for O(1) average time per call after the map grows with the number of keys.
- A scan of every stored pair is the slow version.

## In the interview

All keys happen to land in the same bucket. What happens to lookup time? Explain why doubling the table may leave the problem unchanged and how you would detect that.

```bash
uv run dojo test 12
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
