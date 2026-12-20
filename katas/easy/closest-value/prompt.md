# Closest value

Find the value in a binary search tree of distinct integers that is closest to a target.

## Contract

The node class is given. Write the function.

```python
class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def closest_value(root: Node | None, target: int) -> int | None:
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function closestValue(root, target) {}
```

Return the stored integer with the smallest absolute difference from `target`. If two values tie, return the smaller one. Return `None` for an empty tree.

At every node, all values in the left subtree are smaller and all values in the right subtree are larger than the node's value.

In JavaScript, use `null` for `None`.

## Examples

```text
      10
     /  \
    4    15
   / \     \
  2   6     22
```

```python
closest_value(root, 12) == 10
closest_value(root, 7) == 6
closest_value(root, 16) == 15
closest_value(None, 1) is None
```

`12` is 2 away from 10 and 3 away from 15. `7` is 1 away from 6 and 3 away from 4 and 10.

In a separate tree with only 10 and 14, both values are 2 away from `12`. The smaller value, 10, wins the tie.

## Constraints

- `0 <= number of nodes <= 10_000`
- Aim for O(h) time, where `h` is the tree height.

## In the interview

What running time can you guarantee for a balanced tree? What changes if every node has at most one child?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 46
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
