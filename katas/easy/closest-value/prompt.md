# Closest value

A binary search tree stores distinct integers. Left children are smaller. Right children are larger. Find the value closest to a target.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return that value. If two values are equally close, return the smaller one.

An empty tree returns `None`.

## Example

Values are distinct:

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

A tie: target `12` on a tree whose values are 10 and 14. Both are 2 away. Return 10.

## Constraints

- `0 <= number of nodes <= 10_000`
- Aim for O(h) time. `h` is the height. A balanced tree makes that O(log n). A walk of every node is O(n) and correct. Say that, then use the search-tree order.

## In the interview

Give an example where the last node visited is farther from the target than an ancestor. Which ordering property lets you rule out the other subtree at each step?

```bash
uv run dojo test 46
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
