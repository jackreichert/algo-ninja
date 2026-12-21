# Relay cycle

Determine whether a singly linked list contains a cycle you can reach from its head.

## What a cycle is

You do not build the node class. It is already in the sheet. Each node stores an integer and one link, `next`. The link is empty, or it is another node.

Start at the head and follow `next`. A cycle means you reach a node you have already reached on that walk. The repeated thing is the node itself, not the integer stored in it.

```text
1 -> 2 -> 3 -> None          no cycle
1 -> 1 -> 1 -> None          no cycle
1 -> 1                       cycle, the node points at itself
1 -> 2 -> back to 1          cycle
```

The second row is three different nodes that all store `1`. Same numbers are not a cycle. The third row is one node whose `next` is itself.

The cycle does not have to include the head. This list cycles, because the last link returns to the node `2`:

```text
1 -> 2 -> 3 -> 4
     ^         |
     +---------+
```

Return `False` when the walk reaches an empty link, and when the head itself is empty. Return `True` when the walk repeats a node.

Leave every node and every link unchanged. A check that finds a cycle must not break it.

In JavaScript, use `null` for `None`.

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

## Examples

An empty head is `False`. One node whose `next` is empty is `False`. `1 -> 2 -> 3 -> None` is `False`. `1 -> 1 -> 1 -> None`, three different nodes, is `False`.

One node that points at itself is `True`. `1 -> 2` with the second node pointing back at the first is `True`. The four-node picture above is `True`.

Two nodes that both store `5` and point at each other are `True`. After the check, the first still points at the second, and the second still points at the first.

## Constraints

- Aim for O(n) time and O(1) extra memory.

## In the interview

Once you know a cycle exists, how could you find its length without changing a link? Then explain how you would locate the first node in the cycle.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 38
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
