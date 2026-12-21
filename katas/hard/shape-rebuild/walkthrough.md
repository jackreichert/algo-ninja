# Walkthrough: Shape rebuild

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the nested tree from a preorder walk and an inorder walk. Empty walks return `None`.

### Gotchas

- Treating the values as a search tree inserts 9 to the right of nothing useful and mis-places 20. The walks, not the numeric order, decide the children.
- Returning `[]` for empty walks fails the contract. The empty tree is `None`.

## 2. The solutions

### Slow version

For each span, scan the inorder list to find the root. That is correct and repeats the scan. A map from value to index does the find once.

### Insight

Take the first remaining preorder value as the root. Its inorder index splits the current inorder span into left and right counts. The next that many preorder values build the left subtree. The rest of the span builds the right subtree.

### Walk `[3, 9, 20, 15, 7]` and `[9, 3, 15, 20, 7]`

- Root 3. Left count 1. Left child is 9.
- Right span starts at 20. In that span, 15 is left of 20 and 7 is right.
- The tree is `[3, [9, None, None], [20, [15, None, None], [7, None, None]]]`.

### Cost

Linear in the number of nodes after the index map is built.

## 3. The code

```python
def shape_rebuild(preorder: list[int], inorder: list[int]) -> list | None:
    if not preorder or not inorder:
        return None
    index = {value: place for place, value in enumerate(inorder)}

    def build(pre_lo: int, pre_hi: int, in_lo: int, in_hi: int) -> list | None:
        if pre_lo > pre_hi:
            return None
        root = preorder[pre_lo]
        mid = index[root]
        left_count = mid - in_lo
        left = build(pre_lo + 1, pre_lo + left_count, in_lo, mid - 1)
        right = build(pre_lo + left_count + 1, pre_hi, mid + 1, in_hi)
        return [root, left, right]

    return build(0, len(preorder) - 1, 0, len(inorder) - 1)
```

## Follow-ups

What second walk would you pair with inorder if you had postorder instead of preorder?

Why does a duplicate value make the split ambiguous?
