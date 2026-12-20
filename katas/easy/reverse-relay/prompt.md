# Reverse relay

Reverse a singly linked list in place and return its new head.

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

Use the original nodes with their values unchanged. Reverse the direction of every `next` link so the old tail becomes the head and the old head points to `None`. Do not allocate any new nodes.

Return `None` for an empty list and the same node for a one-node list.

In JavaScript, use `null` for `None`.

## Examples

```text
1 -> 2 -> 3 -> None     becomes     3 -> 2 -> 1 -> None
None                    stays       None
1 -> None               stays       1 -> None
```

## Constraints

- Aim for O(n) time and O(1) extra memory.
- The list has no cycle.

## In the interview

A caller keeps a reference to the middle node. What will that caller see after reversal? How would you test that reversing twice restores every original link, even if all values are equal?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 36
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
