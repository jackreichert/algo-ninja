# Walkthrough: Doubly list

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The linked list you can edit from either side once you are holding a node. Forward order and backward order both have to work, so `prev` is part of the structure, not a comment.

### Gotchas

- Updating the new node's links and leaving the neighbors on their old partners. The chain breaks as soon as you walk.
- Forgetting `prev` because forward order already looks right. Backward order is the check.
- Special-casing an empty list, a delete of the first node, and a delete of the last node. The sentinels make those the same four writes.
- Removing every match. This contract removes the first match and returns true.
- Using a `deque` or a dynamic array. The tests look for `prev` and `next`.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

A dynamic array. Prepend shifts every later item. Delete in the middle shifts too. You also cannot drop a node in O(1) if you only know the node and not its index.

### Insight

Each node stores `prev` and `next`. Two sentinels, head and tail, stay in the list forever and hold no value. The real nodes sit between them. Head's next and tail's prev always exist, including when no real node is present. They point at each other.

Insert before a node `N` creates a node `C`. `C` sits between `N`'s old previous node and `N`.

- `C.prev` is `N.prev`
- `C.next` is `N`
- `N.prev.next` is `C`
- `N.prev` is `C`

Append uses that insert with `N` equal to the tail sentinel. Prepend uses it with `N` equal to `head.next`.

Unlink points the two neighbors at each other. `node.prev.next` becomes `node.next`. `node.next.prev` becomes `node.prev`. Search by value walks from `head.next` and unlinks the first match.

`to_reversed` starts at `tail.prev` and follows `prev` until it reaches the head sentinel. A list that only maintains `next` fails that walk.

### Walk append 1, append 2, prepend 0, delete 1

After the two appends the real chain is head, 1, 2, tail. Prepend 0 inserts before 1. Forward is 0, 1, 2. Backward follows prev from 2 to 0.

Delete 1. The neighbors are 0 and 2. 0's next becomes 2. 2's prev becomes 0. Forward is 0, 2. Backward is 2, 0.

Delete of a missing value returns false and leaves the links alone. Delete of the only remaining value leaves the sentinels pointing at each other.

### Cost

- Time: O(1) to append, prepend, or unlink a node you already hold. O(n) to find a value. O(n) to copy the values into a list.
- Memory: O(n) for the nodes, plus the two sentinels.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from __future__ import annotations


class _Node:
    def __init__(self, value: int | None = None) -> None:
        self.value = value
        self.prev: _Node | None = None
        self.next: _Node | None = None


class DoublyList:
    def __init__(self) -> None:
        self._head = _Node()
        self._tail = _Node()
        self._head.next = self._tail
        self._tail.prev = self._head

    def append(self, value: int) -> None:
        self._link_before(self._tail, value)

    def prepend(self, value: int) -> None:
        self._link_before(self._head.next, value)

    def delete(self, value: int) -> bool:
        node = self._head.next
        while node is not self._tail:
            if node.value == value:
                self._unlink(node)
                return True
            node = node.next
        return False

    def to_list(self) -> list[int]:
        values: list[int] = []
        node = self._head.next
        while node is not self._tail:
            values.append(node.value)
            node = node.next
        return values

    def to_reversed(self) -> list[int]:
        values: list[int] = []
        node = self._tail.prev
        while node is not self._head:
            values.append(node.value)
            node = node.prev
        return values

    def _link_before(self, node: _Node, value: int) -> None:
        previous = node.prev
        created = _Node(value)
        created.prev = previous
        created.next = node
        previous.next = created
        node.prev = created

    def _unlink(self, node: _Node) -> None:
        previous = node.prev
        nxt = node.next
        previous.next = nxt
        nxt.prev = previous
```

This is the same code as `reference.py`.

## Follow-ups

- You already hold the node. How do you move it to the front in O(1)? Kata 40 needs that move.
- A singly linked list can delete a node in O(1) if you also hold the previous node. What can it not do?
- Add a tail pointer to a singly linked list. Which operations become O(1), and which delete is still a scan?

## Close the interview

"Sentinels sit at both ends. Insert rewires the new node and both neighbors. Delete points the neighbors at each other. Backward order walks prev, so those links have to be real."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
