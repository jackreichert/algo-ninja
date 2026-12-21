# Walkthrough: Expression ways

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: every distinct value of a full parenthesization, sorted.

### Gotchas

- Evaluating left to right returns one number and drops the other groupings.
- Listing the same value twice, from two groupings that happen to agree, breaks the unique sorted list.

## 2. The solutions

### Slow version

Recurse on every operator split with no memory. That is correct and repeats the same substring many times.

### Insight

For a substring, every operator index is a split. Solve the left substring and the right substring, then apply the operator to each pair. If the substring has no operator, it is one integer. Store the list of values by substring. At the end, sort the set.

### Walk `"2-1-1"`

- Split at the first `-`: left `2`, right `1-1`. The right is `0`, so one value is `2`.
- Split at the second `-`: left `2-1` is `1`, right `1`, so the other value is `0`.
- Sorted unique: `[0, 2]`.

### Cost

Each substring is solved once. The number of groupings grows quickly, which is why the tests stay short.

## 3. The code

```python
def expression_ways(expr: str) -> list[int]:
    # Every operator is a split. Repeated results collapse at the end.
    memo: dict[str, list[int]] = {}

    def ways(text: str) -> list[int]:
        if text in memo:
            return memo[text]
        found = []
        for index, mark in enumerate(text):
            if mark not in "+-*":
                continue
            for left in ways(text[:index]):
                for right in ways(text[index + 1 :]):
                    if mark == "+":
                        found.append(left + right)
                    elif mark == "-":
                        found.append(left - right)
                    else:
                        found.append(left * right)
        if not found:
            found = [int(text)]
        memo[text] = found
        return found

    return sorted(set(ways(expr)))
```

## Follow-ups

What does `expression_ways("7")` return?

Which groupings of `"1-2*3"` produce `-5` and `-3`?
