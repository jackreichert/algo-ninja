# Walkthrough: Choice set

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: unique subsets, each sorted, the list sorted, empty subset first.

### Gotchas

- Treating the two 2s as distinct positions lists `[1, 2]` twice.
- Forgetting the empty subset drops the first row. An empty input is `[[]]`, not `[]`.

## 2. The solutions

### Slow version

Build the full power set by index, put each sorted tuple in a set, then sort the set. That is correct and does extra work to erase duplicates.

### Insight

Sort first. Walk an index range. Record the path at every node, which includes the empty path. In the loop, if this value equals the previous one and you did not take that previous one at this depth, continue. Otherwise take it and recurse one step to the right.

### Walk `[1, 2, 2]`

- `[]`.
- Take 1: `[1]`, `[1, 2]`, `[1, 2, 2]`.
- Skip 1, take the first 2: `[2]`, `[2, 2]`.
- The second 2 is skipped at the root.

### Cost

Proportional to the number of unique subsets times the subset length.

## 3. The code

```python
def choice_set(values: list[int]) -> list[list[int]]:
    nums = sorted(values)
    found: list[list[int]] = []
    path: list[int] = []

    def walk(start: int) -> None:
        found.append(path.copy())
        for index in range(start, len(nums)):
            if index > start and nums[index] == nums[index - 1]:
                continue
            path.append(nums[index])
            walk(index + 1)
            path.pop()

    walk(0)
    return found
```

## Follow-ups

What do you change if the caller wants combinations of a fixed size only?

How many unique subsets does `[2, 2, 2]` have?
