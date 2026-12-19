# Walkthrough: Relay cycle

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Does following `next` ever return to a node you are already on? Identity matters. A repeated value is not a cycle.

### Gotchas

- Comparing `.value`. Repeated values would look like a cycle.
- Comparing before the first move.
- Moving `fast` by one. The pointers never meet inside a cycle unless they started on top of each other.
- Marking nodes with a spare field. That uses constant memory too, and it modifies the chain. This prompt forbids that.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Walk the chain and store the `id` of each node in a set. If the next node is already in the set, there is a cycle. If you reach `None`, there is not. Time O(n), memory O(n). This is a good answer. The prompt asks you to also know the constant-memory version.

### Insight

Use two pointers on the same chain. `slow` moves one hop. `fast` moves two hops.

If the chain ends, `fast` or `fast.next` becomes `None`. There is no cycle.

If there is a cycle, `fast` laps `slow` inside it. They land on the same node. The check is `slow is fast`, object identity, not equal values.

Start them on the same node and move before you compare. Otherwise the first comparison is true on every non-empty chain.

A node that points at itself is a cycle of length 1. `fast` moves twice and is back on that node. `slow` moves once and is there too.

### Walk `1 -> 2 -> 3 -> 2`

Label the nodes A, B, C, with C pointing at B.

- After one step, slow is B and fast is C.
- After the next step, slow is C and fast is C. Same node. Return `True`.

`1 -> 2 -> 3 -> None` makes `fast` fall off the end. Return `False`.

### Cost

- Time: O(n). Outside the cycle, both pointers cross the stem once. Inside the cycle, `fast` gains one hop per step, so it meets `slow` within one loop of the cycle.
- Memory: O(1).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def has_cycle(head: Relay | None) -> bool:
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

This is the same code as `reference.py`.

The guard `fast.next is not None` also protects `slow`. While `fast` can move two hops, `slow` can move one. You do not need a separate `slow is None` check.

## Follow-ups

- Where does the cycle start? After they meet, put one pointer back at the head. Move both one hop at a time. The node where they meet again is the entrance. The reason is worth a short proof: the stem length and the meeting offset are congruent modulo the cycle length.
- Length of the cycle. Freeze one pointer at the meeting node and count the hops the other pointer needs to return.
- Remove the cycle, or detect a cycle in a graph that is not a list. A general graph needs seen-states, not two pointers. Two pointers use the fact that every node has out-degree at most 1.

## Close the interview

"I move a slow pointer one hop and a fast pointer two hops. If the fast pointer falls off, there is no cycle. If they land on the same node, the fast pointer lapped the slow one inside a cycle. I compare node identity, because values can repeat. Extra memory is constant."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
