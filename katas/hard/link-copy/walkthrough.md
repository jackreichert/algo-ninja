# Walkthrough: Link copy

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: a deep copy of `[value, random_index]` pairs. Indexes stay indexes.

### Gotchas

- Slicing the outer list shares the inner lists. Editing a value edits the copy.
- Replacing a `None` random with 0, or with the value, changes the shape. `None` stays `None`.

## 2. The solutions

### Slow version

Build new nodes, then make a second pass to attach random neighbors as objects. That is the pointer version of this problem. Here the neighbor is already an index, so the second pass is the copy of that number.

### Insight

Each output pair is `[value, index]` allocated fresh. The indexes do not need translation because the copy occupies the same positions as the input.

### Walk the first two nodes

- `[7, None]` becomes a new pair `[7, None]`.
- `[13, 0]` becomes a new pair `[13, 0]`.
- Writing into the input pair does not touch the new pair.

### Cost

One new pair per node. Linear time.

## 3. The code

```python
def link_copy(nodes: list[list[int | None]]) -> list[list[int | None]]:
    # Each pair is a new list, so the copy does not share rows with the input.
    return [[node[0], node[1]] for node in nodes]
```

## Follow-ups

What would you allocate instead if the random field were a real neighbor object rather than an index?

How do you detect an index that points past the end before you copy it?
