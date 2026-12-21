# Walkthrough: Zigzag rows

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: row bands, with every second row reversed. The first row stays left to right.

### Gotchas

- Reversing the child queue, not the recorded row, makes the following row start from the wrong side.
- Sorting a row by value would turn `[20, 9]` into `[9, 20]`. The order is position, not value.

## 2. The solutions

### Slow version

Collect every row left to right, then reverse the odd indexes. That is correct. The mistake is reversing during the child walk.

### Insight

Separate the walk from the presentation. Always enqueue the left child, then the right child. Copy the row's values. Reverse that copy when the row number is odd, counting the root as row 0.

### Walk the sample

- Row 0: `[3]`. Children queued: `9`, `20`.
- Row 1 reverses to `[20, 9]`. Children queued from the unreversed row: `15`, `7`.
- Row 2 stays `[15, 7]`.

### Cost

One visit per node, and each row is written once.

## 3. The code

```python
def zigzag_rows(root: list | None) -> list[list[int]]:
    if root is None:
        return []
    rows: list[list[int]] = []
    level = [root]
    left_to_right = True
    while level:
        values = [node[0] for node in level]
        if not left_to_right:
            values.reverse()
        rows.append(values)
        nxt = []
        for node in level:
            if node[1] is not None:
                nxt.append(node[1])
            if node[2] is not None:
                nxt.append(node[2])
        level = nxt
        left_to_right = not left_to_right
    return rows
```

## Follow-ups

What does the second row look like if the root has only a left child?

How would you emit columns instead of rows?
