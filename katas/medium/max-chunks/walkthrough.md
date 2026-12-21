# Walkthrough: Max chunks

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the most chunks whose individual sorts sort the permutation.

### Gotchas

- Cutting before the prefix max has reached the index leaves a value that belongs in an earlier chunk.
- Counting already-sorted positions misses a chunk that is unsorted inside but still contains the right set.

## 2. The solutions

### Slow version

Try every way to cut the permutation and test whether sorting the pieces sorts the list. Keep the largest count. That is exponential.

### Insight

In a permutation of `0 .. n-1`, the prefix `values[0..i]` is exactly the set `{0, ..., i}` when its maximum is `i`. That prefix can be its own last chunk. Walk once, and add one each time the running max equals the index.

### Walk `[1, 0, 2, 3, 4]`

- Index 0, max `1`, no cut.
- Index 1, max `1`, first chunk.
- Indexes 2, 3, and 4 each close a chunk. The count is 4.

### Cost

One pass and a constant amount of extra memory.

## 3. The code

```python
def max_chunks(values: list[int]) -> int:
    # The prefix is a whole chunk once its max equals its last index.
    seen = -1
    count = 0
    for index, value in enumerate(values):
        seen = max(seen, value)
        if seen == index:
            count += 1
    return count
```

## Follow-ups

What does `max_chunks([0, 1, 2])` return?

What does `max_chunks([0])` return?
