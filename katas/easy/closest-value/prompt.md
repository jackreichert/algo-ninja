# Closest value

Find the stored integer closest to a target. The tree is a binary search tree of distinct integers.

## What you are given

You do not build the tree. Each node stores an integer, a left link, and a right link. A link is empty, or it is another node.

The root is the node you are handed. A missing root means there is no tree.

The tree is ordered by value. Every integer in a node's left subtree is smaller than that node's value. Every integer in its right subtree is larger. The subtree is the child you reach through that link, plus every node below that child. The rule covers every value down there, not only the child itself.

Distance is the absolute difference between a stored integer and the target. `10` and `12` differ by 2. `-8` and `-5` differ by 3. Distance is not the number of links you walk.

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

Return the stored integer with the smallest distance to `target`. If two stored integers are equally far, return the smaller integer. An exact match has distance 0 and wins.

Return `None` for an empty tree.

The tie break is the smaller stored integer. It is not the node closer to the root. It is not the node you would visit last.

In JavaScript, a missing root is `null`, and the function returns `null` for `None`.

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
closest_value(root, 6) == 6
closest_value(None, 1) is None
```

`12` is 2 away from 10 and 3 away from 15, so 10 wins. `7` is 1 away from 6 and 3 away from 4 and from 10. `16` is 1 away from 15 and 6 away from 22. A target that is already stored returns that integer.

A tree that holds only 10 and 14, with 10 on the left of 14:

```text
  14
 /
10
```

Both values are 2 away from 12. The smaller value, 10, wins. The parent does not win a tie just by being the parent.

```text
 -8
   \
   -2
```

`-8` and `-2` are both 3 away from `-5`. The smaller value, `-8`, wins. `-2` is not the answer just because it sits lower in the tree.

A single node `3` returns `3` for a target of `100`.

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
