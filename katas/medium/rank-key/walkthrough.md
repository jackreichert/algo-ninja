# Walkthrough: Rank key

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the `k`th smallest key, counting from 1, in a strict search tree.

### Gotchas

- Returning the root for `k == 1` ignores the left subtree. Rank 1 is the smallest key.
- Counting from 0, or counting a `None` child, shifts every rank by one.

## 2. The solutions

### Slow version

Collect every value, sort the list, and index at `k - 1`. That is correct and it ignores the order the tree already stores.

### Insight

Walk left, then the node, then right. Increment a counter at the node. When the counter hits `k`, that value is the answer and the rest of the walk can stop.

### Walk rank 3

- Left of 3 yields 1, then 2. The counter is 2.
- The root is the next visit. The counter is 3. Return 3.

### Cost

You touch the nodes up through the answer. A balanced tree is about the height plus `k`. The worst tree is a line.

## 3. The code

```python
def rank_key(tree: list | None, k: int) -> int:
    # Inorder visits keys from smallest to largest.
    count = 0
    answer = 0

    def walk(node: list | None) -> None:
        nonlocal count, answer
        if node is None or count >= k:
            return
        walk(node[1])
        if count >= k:
            return
        count += 1
        if count == k:
            answer = node[0]
            return
        walk(node[2])

    walk(tree)
    return answer
```

## Follow-ups

What number would you store in each node so a later rank does not walk the left subtree again?

How does the walk change if the caller wants the `k`th largest key instead?
