# Walkthrough: Merge relays

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Rewire two sorted chains into one sorted chain, using the same nodes.

### Gotchas

- Allocating a new node for each value. The prompt wants the input nodes rewired.
- Forgetting the remainder. One chain usually ends first. Attach the other head.
- Taking the right node when the values are equal. This prompt takes the left node.
- Returning the dummy. Return `dummy.next`.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Copy every value into a list, sort it, and build a new chain. That ignores the sort you were given, and it allocates a node per value.

### Insight

Walk both heads. Link the smaller one, or the left one when the values are equal, and advance that chain. A dummy head gives the tail a node to hang from before the real head exists. Attach whichever chain remains.

### Walk 1, 3, 5 and 2, 2, 4

Compare 1 with 2 and take 1. Compare 3 with 2 and take 2. Compare 3 with the next 2 and take that 2. Compare 3 with 4 and take 3. Compare 5 with 4 and take 4. The right chain is empty, so attach 5.

The result is 1, 2, 2, 3, 4, 5.

On a tie, the left value is less than or equal to the right value, so the left node is linked first.

### Cost

- Time: O(n + m), one pass over both chains.
- Memory: O(1). The dummy head is one extra node and it is not returned.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from __future__ import annotations


class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt


def merge_relays(left: Relay | None, right: Relay | None) -> Relay | None:
    dummy = Relay(0)
    tail = dummy
    while left is not None and right is not None:
        # Equal heads take the node from the left chain.
        if left.value <= right.value:
            tail.next = left
            left = left.next
        else:
            tail.next = right
            right = right.next
        tail = tail.next
    tail.next = left if left is not None else right
    return dummy.next
```

This is the same code as `reference.py`.

## Follow-ups

- Merge k sorted chains. Keep a heap of the current heads.
- The nodes are doubly linked. You also rewire `prev`.
- The chains may be empty. Both `None` returns `None`, and one `None` returns the other head.

## Close the interview

"I keep a tail. Each step I link the smaller head, and on a tie I take the left node. Then I attach the chain that still has nodes. The dummy head never leaves the function."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
