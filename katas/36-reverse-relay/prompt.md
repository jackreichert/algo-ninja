# Reverse relay

A relay is a singly linked list. Reverse it in place. The old tail becomes the head. Every hop points the other way.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return the new head. An empty list stays empty. A single hop stays that hop.

Do not allocate a new node. Rewire `next`.

## Examples

```text
1 -> 2 -> 3 -> None     becomes     3 -> 2 -> 1 -> None
None                    stays       None
1 -> None               stays       1 -> None
```

## Constraints

- The list can be long. Do not use a stack of nodes if you can reverse with a handful of pointers.
- Aim for O(n) time and O(1) extra memory.
- The list has no cycle.

## In the interview

A caller keeps a reference to the middle node. What will that caller see after reversal? How would you test that reversing twice restores every original link, even if all values are equal?

```bash
uv run dojo test 36
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
