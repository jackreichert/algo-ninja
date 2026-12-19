# Flat tree

A binary tree is stored as one line. Write the tree, and read a line back into a tree.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Visit preorder: the node, then its left subtree, then its right subtree. Separate tokens with commas. A missing child is `#`. An empty tree is the empty string, and reading the empty string returns `None`.

`flat_tree` of a tree, passed to `read_flat`, returns a tree of the same shape. A line that runs out of tokens, has tokens left over, or contains a token that is not an integer and not `#` raises `ValueError`.

## Examples

```python
flat_tree(None) == ""
read_flat("") is None
flat_tree(Node(1, Node(2), Node(3))) == "1,2,#,#,3,#,#"
flat_tree(Node(-2, None, Node(4))) == "-2,#,4,#,#"
```

## Constraints

- Up to a few thousand nodes.
- One walk to write, one walk to read. O(n) time.

## In the interview

The line is a stream and you may not store every token first. Where do you remember the child you have not read yet?

```bash
uv run dojo test 50
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
