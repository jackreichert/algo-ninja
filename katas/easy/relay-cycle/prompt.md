# Relay cycle

Determine whether a singly linked list contains a cycle reachable from its head.

## Contract

The node class is given. Write the function.

```python
class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt

def has_cycle(head: Relay | None) -> bool:
```

```javascript
export class Relay {
  constructor(value, nxt = null) {}
}

export function hasCycle(head) {}
```

Return `True` if following `next` leads back to a previously reached node, including a node that points to itself. Different nodes may hold the same value.

Return `False` if the list ends at `None` or the head is `None`. Leave all nodes and links unchanged.

In JavaScript, use `null` for `None`.

## Examples

```text
1 -> 2 -> 3 -> None          False
1 -> 2 -> 3 -> 2             True
1 -> 1                       True
None                         False
```

Here the numbers label nodes. In the second row the last link points back to node `2`. The third row shows a self-link. Two distinct nodes both holding `1` followed by `None` would give `False`.

## Constraints

- Aim for O(n) time and O(1) extra memory.

## In the interview

Once you know a cycle exists, how could you find its length without changing a link? Then explain how you would locate the first node in the cycle.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 38
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
