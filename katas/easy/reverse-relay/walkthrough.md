# Walkthrough: Reverse relay

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Turn a singly linked list around by rewiring `next`. Return the node that is now first. Build no new nodes.

### Gotchas

- Overwriting `next` before you save it. The rest of the list is lost.
- Returning `head`. After the walk, `head` is the tail.
- Building a new list. The prompt wants the same nodes, rewired.
- Recursing to the end and reversing on the way back. That is correct and uses O(n) stack. Mention it, then do the loop.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Push every node onto a list, then write the links from the end. That is clear and uses O(n) extra memory. The prompt asks for a handful of pointers.

### Insight

Hold three positions.

- `previous` starts empty. It is the part you have already reversed.
- `current` starts at the head.
- Before you point `current` backward, save `current.next` in `nxt`. Otherwise that hop is gone.

Then point `current` at `previous`, step both forward, and repeat. When `current` falls off the end, `previous` is the new head.

### Walk `1 -> 2 -> 3`

- Save 2. Point 1 at nothing. Previous is 1. Current is 2.
- Save 3. Point 2 at 1. Previous is 2. Current is 3.
- Save nothing. Point 3 at 2. Previous is 3. Current is nothing.

Return 3. The chain is `3 -> 2 -> 1`.

### Cost

- Time: O(n).
- Memory: O(1).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def reverse_relay(head: Relay | None) -> Relay | None:
    previous = None
    current = head
    while current is not None:
        nxt = current.next
        current.next = previous
        previous = current
        current = nxt
    return previous
```

This is the same code as `reference.py`.

## Follow-ups

- Reverse only the first `k` nodes, or a stretch between two nodes. Same three pointers, with a stop.
- Reverse in groups of `k`. Count the group, reverse it, and stitch the previous group's tail to the new head.
- Detect a cycle first. Kata 38. Do not run this walk on a cycle. It will not end.

## Close the interview

"Three pointers. I save the next hop, point the current hop backward, and advance. The previous pointer is the new head when the current one runs off the end. No new nodes."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
