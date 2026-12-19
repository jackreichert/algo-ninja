# Merge relays

Two relay chains are already sorted by value, smallest first. Splice them into one sorted chain.

## Contract

```python
class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt

def merge_relays(left: Relay | None, right: Relay | None) -> Relay | None:
```

```javascript
export class Relay {
  constructor(value, nxt = null) {}
}

export function mergeRelays(left, right) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Rewire the existing nodes. Do not allocate nodes that carry the input values. When the two heads have the same value, take the node from `left`.

Either argument may be `None`.

## Examples

`left` is 1, then 3, then 5. `right` is 2, then 2, then 4. The result is 1, 2, 2, 3, 4, 5, using those same nodes.

`left` is 1, then 2. `right` is 1, then 3. The result starts with the left 1, then the right 1, then 2, then 3.

## Constraints

- Both chains are finite, sorted in ascending order and share no nodes.
- Aim for one pass and O(1) extra memory. A dummy head is fine. It must not appear in the result.

## In the interview

Suppose the two chains share a tail. Draw the smallest example where rewiring creates a cycle. How would you detect shared nodes if the caller could no longer guarantee disjoint inputs?

```bash
uv run dojo test 39
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
