# Relay cycle

A relay is a singly linked list of hops. A hop points at the next hop, or at nothing. The chain has a cycle when some hop is reachable again by following `next`.

Detect that cycle.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return `True` when a cycle exists, including a hop that points at itself.

Return `False` for an empty chain and for a chain that ends.

Do not modify the chain. Values are not unique, so you cannot detect a cycle by seeing a repeated number.

## Examples

```text
1 -> 2 -> 3 -> None          False
1 -> 2 -> 3 -> 2             True
1 -> 1                       True
None                         False
```

## Constraints

- The chain can be long. Do not store every hop you have seen if you can avoid it.
- Aim for O(n) time and O(1) extra memory.

## In the interview

Once you know a cycle exists, how could you find its length without changing a link? Then explain how you would locate the first node in the cycle.

```bash
uv run dojo test 38
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
