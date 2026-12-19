# Walkthrough: Singly list

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A chain of nodes. Each node holds a value and the next node. `append` adds at the back. `prepend` adds at the front. `delete` removes the first match. `to_list` walks the chain from the front.

### Gotchas

- `append` that walks from the first node every time. It is correct, and it is not O(1).
- Deleting the last node and leaving the tail mark on it. The next `append` chains off the deleted node, so the value comes back.
- Deleting the first node and leaving the head mark on it. The walk still starts at the deleted node.
- `prepend` on an empty list that moves the head and leaves the tail unset. The next `append` has no tail to hang from.
- Removing every match, or returning true when the value is missing. `delete` removes the first match and returns false when there is none.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Remember only the first node. `prepend` is O(1). `append` walks to the end, which is O(n).

### Insight

Remember the last node too. `append` links that node to the new node and moves the mark. `prepend` builds a node whose next is the old first node, then moves the first-node mark. On an empty list the new node is both marks.

`delete` keeps the node before the match. The match's next becomes that node's next. The first node has no node before it, so the head mark moves. If the match was the tail, the tail mark moves to the node before it. After the only node is deleted, both marks are empty.

### Walk append 1, append 2, prepend 0, delete 1

After the two appends the chain is `1 -> 2`, and the tail is 2. Prepend 0 makes `0 -> 1 -> 2`. Delete 1 rewires 0 to point at 2. The chain is `0 -> 2`. The tail is still 2.

Delete 2 next. 2 was the tail, so the tail mark moves to 0, and 0's next is empty. Append 3 then produces `0 -> 3`. If the tail mark had stayed on 2, that append would have produced `0 -> 2 -> 3`.

### Cost

- Time: O(1) for `append` and `prepend`. O(n) for `delete` and `to_list`.
- Memory: O(n) nodes.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from __future__ import annotations


class Node:
    def __init__(self, value: int, nxt: Node | None = None) -> None:
        self.value = value
        self.next = nxt


class SinglyList:
    def __init__(self) -> None:
        self._head: Node | None = None
        self._tail: Node | None = None

    def append(self, value: int) -> None:
        node = Node(value)
        # An empty list has no tail. The new node is both ends.
        if self._tail is None:
            self._head = node
            self._tail = node
            return
        self._tail.next = node
        self._tail = node

    def prepend(self, value: int) -> None:
        node = Node(value, self._head)
        self._head = node
        # The new node is the only node, so it is the tail as well.
        if self._tail is None:
            self._tail = node

    def delete(self, value: int) -> bool:
        previous = None
        current = self._head
        while current is not None:
            if current.value == value:
                # The first node has no previous node. The head itself has to move.
                if previous is None:
                    self._head = current.next
                else:
                    previous.next = current.next
                # The deleted node was the tail. The next append has to chain off the node before it.
                if current is self._tail:
                    self._tail = previous
                return True
            previous = current
            current = current.next
        return False

    def to_list(self) -> list[int]:
        values: list[int] = []
        current = self._head
        while current is not None:
            values.append(current.value)
            current = current.next
        return values
```

This is the same code as `reference.py`.

## Follow-ups

- Reverse the links in place and allocate no new node. That is kata 36.
- Give each node a previous link, so a backward walk does not scan from the front. That is kata 37.
- Delete through a handle to the node. The search by value goes away. Say what the caller may do with the handle after the node is gone.

## Close the interview

"Each value is a node with a next link. The list keeps the first node and the last node. Append hangs a node on the tail. Prepend moves the head. Delete rewires around the first match, and moves the head or the tail when the match was an end."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
