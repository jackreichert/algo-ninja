# Walkthrough: Common lead

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The deepest node that has both names in its subtree. A node counts as being in its own subtree. If either name is absent, there is no answer.

### Gotchas

- Finding one target is insufficient. Its descendant might be the other target, or the other name might be missing.

- Forgetting the missing-name case. The classic walk assumes both nodes exist.
- Comparing names that are not unique. This prompt guarantees unique names.
- Treating the root as a special case. The same rule covers it.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Find the path from the root to `a` and the path to `b`. Walk those paths while they share a prefix. The last shared node is the answer. That is clear, and it needs parent links or two stored paths. One post-order walk does the same job.

### Insight

Count the distinct target names encountered so far. An entry frame saves the current count before visiting the node. An exit frame compares that saved count with the count after both children finish. Only matches in this subtree contribute to the difference.

The first subtree to finish with every target is the lowest common lead. A set makes identical names one target. If no subtree qualifies, return `None`. An explicit stack also handles a chain deeper than the language recursion limit.

### Walk `d` and `e` on the sample tree

Enter `b` with zero matches. Visiting `d` adds one. Enter `e` with one match and leave with two. Its own contribution is only one, so `e` cannot be the answer. Exiting `b` gives two minus zero, so return `b` before exiting its parent.

### Cost

- Time: O(n). Every node is visited once.
- Memory: O(h) for the explicit stack. A skewed tree makes that O(n).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def common_lead(root: Node | None, a: str, b: str) -> str | None:
    if root is None:
        return None

    targets = {a, b}
    matches = 0
    # On exit, the change in matches counts targets in this subtree.
    stack: list[tuple[Node, int | None]] = [(root, None)]
    while stack:
        node, before = stack.pop()
        if before is not None:
            if matches - before == len(targets):
                return node.value
            continue

        stack.append((node, matches))
        if node.value in targets:
            matches += 1
        if node.right is not None:
            stack.append((node.right, None))
        if node.left is not None:
            stack.append((node.left, None))
    return None
```

This is the same code as `reference.py`.

## Follow-ups

- If both names are guaranteed to exist, how would a recursive solution combine the two child results?
- Parent pointers exist. Walk one node to the root, store the ancestors, then walk the other node until you hit that set.
- The tree is a binary search tree. You can descend once: if both names are smaller, go left; if both are larger, go right; otherwise this node is the split. That costs O(h).

## Close the interview

"One post-order walk. A node is the answer when the two names fall in different child subtrees, or when this node is one name and the other name is in its subtree. I also record that both names exist, because a missing name must return nothing."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
