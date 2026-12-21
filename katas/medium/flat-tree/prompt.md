# Flat tree

Write a binary tree as one line of text, and read that line back into a tree with the same values and the same empty sides.

## What you are given

You do not build the node class. Each node stores an integer, a left link, and a right link. A link is empty, or it is another node.

The writing order is preorder, plus a mark for every missing child. Preorder means: the node's own value, then the whole left subtree, then the whole right subtree. It is not inorder, which would put the left subtree before the node's value. It is not a row-by-row listing.

Every missing child is a `#` token. A leaf is not just its value. A leaf is that value, then `#` for the missing left child, then `#` for the missing right child. Those two marks are how a reader knows the next token belongs to an ancestor, and which side is empty.

Tokens are separated by commas. No spaces. No trailing comma.

The empty tree is the empty string. It is not `#`. A lone `#` is not a tree.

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

`flat_tree` returns that line. `read_flat` returns the root of the tree the line describes.

Each node in the line consumes its own token and then exactly two subtrees. A subtree is either `#` or another node written the same way. An integer token may be negative, written the way `-2` is written, with the sign in the token and no space.

Raise `ValueError` when the tokens run out before the root's subtrees are finished, when any token is left over after the root is finished, or when a token is neither an integer nor `#`.

Reading the line `flat_tree` just wrote returns a tree with the same values and the same empty sides. The new nodes are new objects. The shape is what has to match.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```text
  1
 / \
2   3
```

```python
flat_tree(None) == ""
read_flat("") is None
flat_tree(Node(1, Node(2), Node(3))) == "1,2,#,#,3,#,#"
```

Read `1`, then the left subtree `2,#,#`, then the right subtree `3,#,#`. The first `#` after `2` is the missing left child of `2`, not a child of `1`.

```text
-2
  \
   4
```

```python
flat_tree(Node(-2, None, Node(4))) == "-2,#,4,#,#"
```

The first `#` is the missing left child of `-2`. The right subtree is `4,#,#`. Swapping the sides would be a different line, `-2,4,#,#,#`.

```text
  4
 /
5
```

`flat_tree` of this tree is `4,5,#,#,#`. The last `#` is the missing right child of `4`. Reading that line rebuilds this shape. Reading `flat_tree`'s line and comparing values and sides gets the same tree back.

These lines raise `ValueError`:

- `1,2` runs out. `2` never gets two subtrees, and `1` never gets a right subtree.
- `1,#` runs out. One side of `1` was never written.
- `1,#,#,#` has a token left after `1` and its two empty children.
- `#` is not the empty tree. The empty tree is only `""`.
- `nope` is neither an integer nor `#`.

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
