# Walkthrough: Closest value

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The stored integer nearest a target. On a tie, take the smaller integer. The tree is a binary search tree, so order is information.

### Gotchas

- Going toward the target and forgetting to record the node you are leaving. The closest value is often an ancestor, not a leaf.
- Breaking ties toward the larger value, or toward whichever node you saw last.
- Assuming the tree is balanced. Say O(h), and say a skewed tree is O(n).

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Visit every node and keep the best distance. O(n). Correct on any binary tree. The search property lets you ignore a side.

### Insight

Start at the root and remember the closest value seen.

If the target equals the node, you are done.

If the target is smaller, the closer values that might beat the current node are on the left. Every value on the right is even larger. Go left.

If the target is larger, go right.

On a tie, replace the saved value only when the new one is smaller. `abs` decides closeness. The comparison `node.value < best` decides the tie.

### Walk target 12 on the sample

- 10 is 2 away. Save 10. 12 is larger, so go right.
- 15 is 3 away, worse than 2. 12 is smaller than 15, so go left. The left child is missing.
- 10 remains the answer. 22 was never visited, and it is farther.

Target 12 on a tree of 10 and 14: both are 2 away. 10 is smaller, so it wins even if you visit 14 second.

### Cost

- Time: O(h).
- Memory: O(1) for the loop. A recursive version uses O(h) stack.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def closest_value(root: Node | None, target: int) -> int | None:
    best: int | None = None
    node = root
    while node is not None:
        distance = abs(node.value - target)
        best_distance = None if best is None else abs(best - target)
        closer = best is None or distance < best_distance
        tie_to_smaller = best is not None and distance == best_distance and node.value < best
        if closer or tie_to_smaller:
            best = node.value
        if target < node.value:
            node = node.left
        elif target > node.value:
            node = node.right
        else:
            return node.value
    return best
```

This is the same code as `reference.py`.

## Follow-ups

- The floor, the greatest value less than or equal to the target. Same walk. Keep the best value that is still `<= target`.
- The successor of a value. If the node has a right child, take the leftmost node there. Otherwise walk up until you come from a left child.
- Validate that the tree is a search tree. Carry an allowed low and high bound. A local "left child is smaller" check misses a grandchild that breaks the ancestor's bound.

## Close the interview

"I walk as in a search. I keep the closest value seen, and on a tie I keep the smaller one. I only descend into the side that can beat it. The cost is the height."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
