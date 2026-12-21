# Walkthrough: Weave text

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether `text` is an order-preserving interleaving of the two sources.

### Gotchas

- Comparing sorted characters accepts a text that reorders one source. `abdc` is not a weave of `ab` and `cd`.
- A length mismatch is false. Do not try to match a text that is shorter than the two sources combined.

## 2. The solutions

### Slow version

Recurse, taking the next character from the left when it matches, or from the right when it matches. That is correct and it repeats the same pair of indexes.

### Insight

`ok[col]` means the first `row` characters of `left` and `col` characters of `right` weave the prefix of `text` of that combined length. A cell stays true when the new character matches the source you advance. Roll one row at a time.

### Walk the empty triple

- Lengths match.
- The single cell starts true and no loop runs.
- The answer is true.

### Cost

The product of the two source lengths. One row of memory.

## 3. The code

```python
def weave_text(left: str, right: str, text: str) -> bool:
    # Take the next letter from left or from right, and nowhere else.
    if len(left) + len(right) != len(text):
        return False
    rows = len(left)
    cols = len(right)
    ok = [False] * (cols + 1)
    ok[0] = True
    for col in range(1, cols + 1):
        ok[col] = ok[col - 1] and right[col - 1] == text[col - 1]
    for row in range(1, rows + 1):
        ok[0] = ok[0] and left[row - 1] == text[row - 1]
        for col in range(1, cols + 1):
            take_left = ok[col] and left[row - 1] == text[row + col - 1]
            take_right = ok[col - 1] and right[col - 1] == text[row + col - 1]
            ok[col] = take_left or take_right
    return ok[cols]
```

## Follow-ups

What would you store if the caller wanted one assignment of each text character to a source?

How does the table change if a third string joins the weave?
