# Walkthrough: Range sums

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: inclusive range sums, after replacements, in order.

### Gotchas

- Adding the new value without removing the old one makes the second sum `10` or worse.
- A prefix that stops before `right`, instead of through `right`, drops the last index of the range.

## 2. The solutions

### Slow version

Keep a copy of the array. On `set`, replace one cell. On `sum`, add the slice. That is correct and too slow for the bound.

### Insight

A binary indexed tree holds prefix sums. Index `i` in the tree covers a block ending at `i`, using the low bit of `i` as the block length. A point update walks those blocks upward. A prefix walks them downward. `set` updates by `new - old`. `sum` returns `prefix(right + 1) - prefix(left)`.

### Walk `[1, 3, 5]`

- The tree starts with prefix `9` across the whole array.
- The first operation appends `9`.
- The set at index `1` adds `-1`. The next sum appends `8`.

### Cost

Each operation is logarithmic in the length. The caller's array is copied once and then left alone.

## 3. The code

```python
def range_sums(values: list[int], ops: list) -> list[int]:
    # set sends the delta new - old. A sum is two prefixes.
    length = len(values)
    tree = [0] * (length + 1)
    current = list(values)

    def add(index, delta):
        index += 1
        while index <= length:
            tree[index] += delta
            index += index & -index

    def prefix(index):
        total = 0
        while index:
            total += tree[index]
            index -= index & -index
        return total

    for index, value in enumerate(current):
        add(index, value)
    out = []
    for op, left, right in ops:
        if op == "sum":
            out.append(prefix(right + 1) - prefix(left))
        else:
            add(left, right - current[left])
            current[left] = right
    return out
```

## Follow-ups

What does a `set` to the same value change in the tree?

How would you answer `add` on a range if the operation were an increment instead of a replacement?
