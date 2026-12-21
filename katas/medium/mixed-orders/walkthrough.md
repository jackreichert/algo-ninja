# Walkthrough: Mixed orders

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: every distinct arrangement, listed in dictionary order.

### Gotchas

- Treating the two 1s as different people produces six lists. The contract wants three.
- Sorting `values` itself breaks a caller that still needs the original order.

## 2. The solutions

### Slow version

Generate arrangements as if every index were a distinct value, put the lists in a set, and sort what remains. That is correct and it builds the duplicates before throwing them away.

### Insight

Sort a copy so equal values are neighbors. Skip a value when it equals the previous value and that previous copy is still unused. Each distinct arrangement is built once, already in dictionary order.

### Walk `[1, 1, 2]`

- First list: 1, 1, 2.
- Next first-step still uses a 1, then 2, then the other 1: `[1, 2, 1]`.
- Last first-step is 2, then the two 1s: `[2, 1, 1]`.

### Cost

A sort, then one branch per distinct arrangement. The output can be as large as the number of distinct permutations.

## 3. The code

```python
def mixed_orders(values: list[int]) -> list[list[int]]:
    # Sort a copy so equal values sit together and the lists come out in order.
    items = sorted(values)
    used = [False] * len(items)
    built: list[list[int]] = []
    path: list[int] = []

    def walk() -> None:
        if len(path) == len(items):
            built.append(path.copy())
            return
        for index, value in enumerate(items):
            if used[index]:
                continue
            if index > 0 and value == items[index - 1] and not used[index - 1]:
                continue
            used[index] = True
            path.append(value)
            walk()
            path.pop()
            used[index] = False

    walk()
    return built
```

## Follow-ups

What changes if the caller wants the arrangements in the input order Orderings uses, instead of numeric order?

How do you explain the skip when the repeated value is not an integer but a letter that appears twice?
