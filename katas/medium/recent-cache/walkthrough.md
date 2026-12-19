# Walkthrough: Recent cache

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A fixed-size cache. Reads and writes refresh recency. A new key into a full cache drops the least recently used key. An update of an existing key does not change the size.

### Gotchas

- Evicting the most recently used key. The back of the list is the victim, not the front.
- Forgetting to refresh on `get`. The next insert then evicts a key the caller just read.
- Treating an update as a new entry. You would evict a key and then overflow, or store the same key twice.
- Using a singly linked list. You cannot unlink an arbitrary node in O(1) without its previous pointer.
- Deleting from the map and leaving the node on the list, or the reverse. They have to move together.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Keep an ordered list of keys, most recent at the front. Lookup scans the list. Moving a key to the front scans it too. Both are O(n). Say that, then make both ends O(1).

### Insight

You need two abilities at once:

- Find a key in O(1). That is a hash map from key to node.
- Move a node to the front, and drop the back, in O(1). That is a doubly linked list. A doubly linked node can leave its place once you hold the node, because you can rewire `prev` and `next` without scanning.

Use two sentinel nodes, `head` and `tail`. Real entries live between them. The node after `head` is the most recently used. The node before `tail` is the least recently used. Sentinels mean every real node always has a neighbor, so unlink has no empty-end cases.

`get`: map lookup. If the node exists, unlink it and insert it after `head`. Return the value.

`put` of an existing key: replace the value, then do the same move.

`put` of a new key while full: unlink the node before `tail`, delete it from the map, then insert the new node after `head`.

`collections.OrderedDict` is this structure in the standard library. `move_to_end` and `popitem(last=False)` are the two list operations. It is a fair Python answer when you describe the list underneath it. The reference below is the list, because that is the version an interviewer can ask you to draw.

### Walk capacity 2

- `put a`, `put b`. Order from most recent: `b`, `a`.
- `get a` returns 1 and moves `a` in front of `b`.
- `put c` evicts `b`. Order: `c`, `a`.
- `get b` is `None`.

### Cost

- Time: O(1) average for `get` and `put`. The map is average O(1). The list edits are O(1).
- Memory: O(capacity).

## 3. The code

Write this version on the sheet.

### Best solution

```python
class _Node:
    def __init__(self, key: str, value: int):
        self.key = key
        self.value = value
        self.prev: _Node | None = None
        self.next: _Node | None = None


class RecentCache:
    def __init__(self, capacity: int) -> None:
        if capacity < 1:
            raise ValueError("capacity must be at least 1")
        self.capacity = capacity
        self._nodes: dict[str, _Node] = {}
        self._head = _Node("", 0)
        self._tail = _Node("", 0)
        self._head.next = self._tail
        self._tail.prev = self._head

    def get(self, key: str) -> int | None:
        node = self._nodes.get(key)
        if node is None:
            return None
        self._move_front(node)
        return node.value

    def put(self, key: str, value: int) -> None:
        node = self._nodes.get(key)
        if node is not None:
            node.value = value
            self._move_front(node)
            return
        if len(self._nodes) == self.capacity:
            oldest = self._tail.prev
            assert oldest is not None and oldest is not self._head
            self._unlink(oldest)
            del self._nodes[oldest.key]
        fresh = _Node(key, value)
        self._nodes[key] = fresh
        self._insert_front(fresh)

    def _move_front(self, node: _Node) -> None:
        self._unlink(node)
        self._insert_front(node)

    def _unlink(self, node: _Node) -> None:
        assert node.prev is not None and node.next is not None
        node.prev.next = node.next
        node.next.prev = node.prev

    def _insert_front(self, node: _Node) -> None:
        nxt = self._head.next
        assert nxt is not None
        node.prev = self._head
        node.next = nxt
        self._head.next = node
        nxt.prev = node
```

This is the same code as `reference.py`.

## Follow-ups

- TTL plus LRU. Each node also stores an expiry. `get` treats an expired node as missing and unlinks it. Evict expired nodes before you evict the least recent live node.
- LFU, least frequently used. Track a count per key, and a structure of keys per count. Evict the lowest count, and break ties by recency. This is the usual harder follow-up.
- Thread safety. One lock around `get` and `put` is the simple answer. Say what the lock covers. Do not invent a lock-free list in the interview unless that is the question.

## Close the interview

"A map finds the node. A doubly linked list with sentinels orders the nodes from most recent to least recent. Get and put move the node to the front. A new key at capacity unlinks the node before the tail and drops it from the map. Each call is constant time."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
