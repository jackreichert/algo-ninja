# Merge relays

Merge two sorted singly linked lists into one chain. Return the head of that chain.

## What you are given

You do not build the node class. It is already in the sheet. Each node stores an integer and one link, `next`. The link is empty, or it is another node. The head is the first node. An empty head means that chain has no nodes.

Each input chain is already sorted so every value is less than or equal to the value after it. Equal values are allowed. The chains are finite. They share no nodes. The same object is not in both inputs.

Rewire the existing nodes into one chain. Each input node appears exactly once. Do not allocate a replacement node. Keep each node's value. Keep the relative order of nodes that came from the same input.

The result is also sorted so every value is less than or equal to the next. When the two front values are equal, the node from `left` comes before the node from `right`. Same numbers do not make the nodes interchangeable. The tests hold onto the original objects.

If one head is empty, return the other head. That chain stays as it was. If both heads are empty, return empty.

The last node's `next` is empty. Do not leave a link pointing at a node that already appears earlier in the result.

In JavaScript, use `null` for `None`.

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

## Examples

`left` is the nodes 1, then 3, then 5. `right` is the nodes 2, then 2, then 4. The result uses those same six objects, in this order: left's 1, right's first 2, right's second 2, left's 3, right's 4, left's 5.

`left` is node A holding 1, then node B holding 2. `right` is node C holding 1, then node D holding 3. The values are equal at the front, so the left node comes first. The chain is A, then C, then B, then D. D's `next` is empty.

Both sides empty returns empty. A chain of one node merged with an empty side returns that same node. An empty left side merged with `5 -> 6` returns that same head, still followed by `6`.

Both sides are `2 -> 2`, four different nodes. The result is the two left nodes, in their original order, then the two right nodes, in their original order.

## Constraints

- Both chains are finite, sorted from smaller to larger, and share no nodes. Equal neighbors are allowed.
- Aim for one pass and O(1) extra memory. Only original nodes may appear in the result.

## In the interview

How would you verify that the result contains every original node exactly once when all the values are equal?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 39
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
