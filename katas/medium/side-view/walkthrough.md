# Walkthrough: Side view

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the last value of each breadth-first row.

### Gotchas

- Returning every right child misses a row whose right side is empty. The left-leaning sample keeps 2 and 4.
- Taking the first node of the row is the other side. This kata keeps the last.

## 2. The solutions

### Slow version

List every row the way row bands does, then keep the last value of each list. That is correct and it stores nodes it is about to throw away.

### Insight

A breadth-first row already ends on the node you want. When you finish a row, append that final value, and queue children left then right so the next row stays in order.

### Walk the first sample

- Row `[1]` ends on 1.
- Row `[2, 3]` ends on 3.
- Row `[5, 4]` ends on 4.

### Cost

One visit per node, plus a queue for the current row.

## 3. The code

```python
def side_view(tree: list | None) -> list[int]:
    # The last node of each breadth-first row is the side view.
    if tree is None:
        return []
    view: list[int] = []
    level = [tree]
    while level:
        view.append(level[-1][0])
        nxt = []
        for node in level:
            left, right = node[1], node[2]
            if left is not None:
                nxt.append(left)
            if right is not None:
                nxt.append(right)
        level = nxt
    return view
```

## Follow-ups

What changes if the caller wants the first node of each row instead of the last?

How would you mark the rows if the tree were n-ary, with a list of children instead of a left and a right?
