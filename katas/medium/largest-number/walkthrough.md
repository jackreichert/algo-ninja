# Walkthrough: Largest number

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the largest decimal concatenation, as a string, with no extra leading zero.

### Gotchas

- Sorting the integers numerically puts `10` before `2` and returns `"102"`.
- Joining several zeros without the special case returns a string of zeros instead of `"0"`.

## 2. The solutions

### Slow version

Try every order, join the strings, and keep the maximum. That is factorial and correct.

### Insight

Compare two strings by which concatenation is larger. That comparison sorts the whole list into the best order. Join them. If the first string is `"0"`, the number is zero.

### Walk `[3, 30, 34, 5, 9]`

- `9` comes first, then `5`.
- `"343"` beats `"334"`, so `34` comes before `3`.
- `"330"` beats `"303"`, so `3` comes before `30`.
- The join is `"9534330"`.

### Cost

Sorting pairs of short strings. The values themselves are not rewritten.

## 3. The code

```python
from functools import cmp_to_key


def largest_number(values: list[int]) -> str:
    # a belongs first when the concatenation a+b reads larger than b+a.
    parts = [str(value) for value in values]

    def order(left: str, right: str) -> int:
        if left + right > right + left:
            return -1
        if left + right < right + left:
            return 1
        return 0

    parts.sort(key=cmp_to_key(order))
    if not parts or parts[0] == "0":
        return "0"
    return "".join(parts)
```

## Follow-ups

What does `largest_number([0, 1])` return?

What does `largest_number([0])` return?
