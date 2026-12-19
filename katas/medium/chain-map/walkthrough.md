# Walkthrough: Chain map

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A hash map you can explain on a board. Put, get, delete, and a size. The language's dictionary is off limits.

### Gotchas

- Using the language dictionary. The tests reject it.
- Forgetting to compare keys inside the bucket. The hash is a hint. Equal hashes can still be different keys.
- Counting an overwrite as a new key. Size stays the same when the key was already there.
- Growing by calling `put`. `put` may grow again while the pairs are only half moved.
- Hashing with the old bucket count after the list has doubled. Recompute the index from the new length.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

One list of pairs. Every call scans the list. That is O(n) per call.

### Insight

Split the pairs into buckets. A hash of the key chooses the bucket, so a call scans one short list instead of every key.

```text
index = 0
for each character in the key:
    index = (index * 33 + code of the character) modulo bucket count
```

A collision is two keys in the same bucket. Scan that bucket and compare keys. The matching key overwrites. A missing key appends.

When the number of keys is more than three quarters of the bucket count, the chains get long. Double the buckets, reset the size, and place every pair again. The modulo uses the new count, so a key can land in a new bucket. Grow through the place step, not through `put`, or the grow would call itself.

### Walk the example

Put `"a"` at 1. One bucket gains `("a", 1)`. Size is 1.

Put `"b"` at 2. Size is 2. Get `"a"` scans the bucket for `"a"` and returns 1.

Put `"a"` at 3. The key is already in a bucket, so the pair becomes `("a", 3)`. Size stays 2.

Delete `"b"`. That pair leaves its bucket. Size is 1. `has("b")` scans and finds nothing.

An empty string hashes to 0. It is a real key. Get and delete of a missing key raise `KeyError`.

### Cost

- Time: O(1) average per call while the chains stay short. One grow copies every pair, and grows are rare enough that the average stays constant. Worst case is O(n) when every key lands in one bucket.
- Memory: O(n) for the pairs, plus the empty buckets.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Open addressing stores one pair per slot and probes the next slot on a collision. How does delete leave a tombstone so later probes still work?
- Why does doubling, rather than adding one bucket, keep the average cost constant?
- Keys arrive already hashed. What does your map still have to store, and why?

## Close the interview

"I hash the key into a bucket and keep a short chain of pairs there. The same key overwrites. When the chains would get long, I double the buckets and place every pair again."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
