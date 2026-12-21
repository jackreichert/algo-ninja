# Reverse relay

Reverse a singly linked list in place and return its new head.

## What the list is

You do not build the node class. It is already in the sheet. Each node stores two things: an integer, and one link named `next`. The link is empty, or it is another node.

The head is the first node. Follow `next` to walk forward. The last node's link is empty. That node is the tail. The list you receive has no cycle. Following `next` reaches the end.

```text
1 -> 2 -> 3 -> None
```

Reverse means turn the links around. The old tail becomes the head. The old head's `next` becomes empty. Every node in between points at the node that used to point at it.

```text
3 -> 2 -> 1 -> None
```

Use the original node objects. Keep each value the same. Do not allocate a replacement node. The returned head is the old tail object, not a new node that happens to hold the same number.

Return `None` for an empty list. A one-node list is already reversed. Return that same node.

Reversing twice restores every original link. That includes a list whose values are equal. A caller who kept the old head sees that same object become the head again, with its original `next`.

In JavaScript, use `null` for `None`.

## Contract

The node class is given. Write the function.

```python
class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt

def reverse_relay(head: Relay | None) -> Relay | None:
```

```javascript
export class Relay {
  constructor(value, nxt = null) {}
}

export function reverseRelay(head) {}
```

## Examples

```text
1 -> 2 -> 3 -> None     becomes     3 -> 2 -> 1 -> None
None                    stays       None
1 -> None               stays       1 -> None
```

A chain `4 -> 5 -> 6 -> 7` becomes `7 -> 6 -> 5 -> 4`. The returned node is the original node that held `7`.

Two nodes that both hold `7` reverse and then reverse again. The original head object is the head again. Its `next` is the original second node. That second node's `next` is empty.

## Constraints

- Aim for O(n) time and O(1) extra memory.
- The list has no cycle.
- Do not allocate any new nodes.

## In the interview

A caller keeps a reference to the middle node. What will that caller see after reversal? How would you test that reversing twice restores every original link, even if all values are equal?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 36
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
