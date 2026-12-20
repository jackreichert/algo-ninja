# Common lead

A binary tree represents a reporting hierarchy. Given two names, find the deepest person in both chains of command.

## Contract

The `Node` class is given. Write the function.

```python
class Node:
    def __init__(self, value: str, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def common_lead(root: Node | None, a: str, b: str) -> str | None:
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function commonLead(root, a, b) {}
```

Each person's chain includes that person and every ancestor up to the root. Return the name of the shared ancestor farthest from the root. If one person reports directly or indirectly to the other, return the other's name.

If the names are identical and present, return that name. If either name is missing or the tree is empty, return `None`.

In JavaScript, use `null` for `None`.

## Examples

```text
      a
    /   \
   b     c
  / \     \
 d   e     f
```

```python
common_lead(root, "d", "e") == "b"
common_lead(root, "d", "f") == "a"
common_lead(root, "b", "d") == "b"
common_lead(root, "d", "d") == "d"
common_lead(root, "d", "z") is None
```

The chain for `d` includes `d`, `b` and `a`. Both `b` and `a` also cover `e`, but `b` is deeper.

## Constraints

- `0 <= number of nodes <= 10_000`
- Names are unique non-empty strings.
- Aim for one walk of the tree, O(n) time, O(h) extra memory. `h` is the height.

## In the interview

A team asks thousands of questions about the same reporting tree each day. What would you precompute? Compare the cost of answering a query with the cost of moving a whole team.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 48
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
