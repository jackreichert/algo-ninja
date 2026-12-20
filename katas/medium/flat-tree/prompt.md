# Flat tree

Encode a binary tree as a single line of text and decode that line into a tree with the same shape and values.

## Contract

The node class is given. Write both functions.

```python
class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def flat_tree(root: Node | None) -> str: ...
def read_flat(text: str) -> Node | None: ...
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function flatTree(root) {}
export function readFlat(text) {}
```

For a nonempty tree, `flat_tree` returns comma-separated tokens in preorder. Each node contributes its integer value, followed by the encoding of its left subtree and then its right subtree. Each missing child contributes a `#` token. Use no spaces or trailing comma.

`read_flat` returns the root of the decoded tree. Raise `ValueError` if tokens run out before the tree is complete, extra tokens remain, or any token is neither an integer nor `#`.

The empty tree has its own encoding. Write it as `""` and return `None` when reading `""`.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```python
flat_tree(None) == ""
read_flat("") is None
flat_tree(Node(1, Node(2), Node(3))) == "1,2,#,#,3,#,#"
flat_tree(Node(-2, None, Node(4))) == "-2,#,4,#,#"
```

In `-2,#,4,#,#`, the first `#` marks the missing left child of `-2`. Reading `-2,#,4,#` raises `ValueError` because the last child is unaccounted for.

## Constraints

- Up to a few thousand nodes.
- One walk to write, one walk to read. O(n) time.

## In the interview

If the input arrived one token at a time, how much memory would you need beyond the tree itself? When could you declare the input invalid?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 50
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
