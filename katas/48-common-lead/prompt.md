# Common lead

An escalation tree is a binary tree. Each node value is unique. A person is in their own chain of command: a node is an ancestor of itself.

Given two names, return the lowest lead who covers both. "Lowest" means the deepest such node, furthest from the root.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return that lead's value.

If `a` and `b` are the same name and that node exists, return it.

If either name is missing, or the root is `None`, return `None`.

## Example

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

## Constraints

- `0 <= number of nodes <= 10_000`
- Names are unique non-empty strings.
- Aim for one walk of the tree, O(n) time, O(h) stack memory. `h` is the height.

## In the interview

A team asks thousands of questions about the same reporting tree each day. What would you precompute? Compare the cost of answering a query with the cost of moving a whole team.

```bash
uv run dojo test 48
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
