# Common lead

A binary tree is a reporting hierarchy. Given two names, return the deepest person who is on both chains of command.

## What you are given

You do not build the tree. Each node stores a name, a left link, and a right link. A link is empty, or it is another node. Names are unique non-empty strings.

The root is the top of the hierarchy. Left and right are two people who report to that node. The side is not a rank. The left report is not above the right report.

A person's chain is that person, then their boss, then that boss's boss, and so on up to the root. Walk parent links, not child links, when you read a chain.

The common lead is the shared person farthest from the root. Farthest means the most steps down from the root. It does not mean the name that comes last in the alphabet, and it does not mean the larger number when a name happens to spell a number.

If one person is on the other person's chain, the answer is the one closer to the root of those two. That person is the lead. The person lower down reports to them, directly or through other people.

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

Return that person's name.

The order of `a` and `b` does not matter. Swapping them returns the same name.

If the two names are the same and that person is in the tree, return the name. One person is on their own chain.

If either name is missing, or the tree is empty, return `None`. A missing tree does not contain a name, even when both arguments are the same string.

In JavaScript, use `null` for `None`. A missing root is `null`.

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
common_lead(root, "e", "d") == "b"
common_lead(root, "d", "f") == "a"
common_lead(root, "b", "d") == "b"
common_lead(root, "f", "c") == "c"
common_lead(root, "d", "d") == "d"
common_lead(root, "d", "z") is None
common_lead(root, "z", "y") is None
common_lead(None, "a", "a") is None
```

The chain for `d` is `d`, then `b`, then `a`. The chain for `e` is `e`, then `b`, then `a`. Both `b` and `a` are shared. `b` is farther from the root, so `b` is the lead.

`d` reports to `b`, so the lead of `d` and `b` is `b`, not `a`. `f` reports to `c`, so the lead is `c`. `d` and `f` share only `a`.

A single node `"a"` returns `"a"` for the arguments `"a"` and `"a"`.

```text
    a
   / \
  b   e
 / \
c   d
```

The lead of `c` and `d` is `b`. The lead of `c` and `e` is `a`. `e` is not under `b`, even though `e` sits on the right.

A spine of 10000 nodes is the same kind of tree. Each node is the right child of the one above it. The root's name is `"0"`. The bottom name is `"9999"`. The lead of `"8000"` and `"9999"` is `"8000"`, because `"8000"` sits on the chain from `"9999"` up to the root. The answer is that person. It is not the smaller number hidden in the spelling, and it is not `"0"` just because the root is on every chain.

One nested call per node on that spine is deeper than Python's default call stack. The call still has to return `"8000"`.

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
