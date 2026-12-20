# Merge relays

Merge two sorted singly linked lists into one chain in nondecreasing order. Return the head of that chain.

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

Rewire the existing nodes so each appears exactly once in the result. Preserve their values and their relative order within each input. For equal values, nodes from `left` come before nodes from `right`. Do not allocate replacement nodes.

If one head is `None`, return the other head. If both are `None`, return `None`.

In JavaScript, use `null` for `None`.

## Examples

`left` is 1, then 3, then 5. `right` is 2, then 2, then 4. The result is 1, 2, 2, 3, 4, 5, using those same nodes.

`left` is 1, then 2. `right` is 1, then 3. The result starts with the left 1, then the right 1, then 2, then 3.

## Constraints

- Both chains are finite, sorted in ascending order and share no nodes.
- Aim for one pass and O(1) extra memory. Only original nodes may appear in the result.

## In the interview

How would you verify that the result contains every original node exactly once when all the values are equal?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 39
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
