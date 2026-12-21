# Walkthrough: One edit

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether one insert, one delete, one replace, or no edit is enough.

### Gotchas

- `ab` and `ba` look close and still need two replacements. One edit does not reorder freely.
- A length gap of 2 is already false. Do not walk the strings hoping later characters match.

## 2. The solutions

### Slow version

Fill the edit-distance row and see whether the corner is 0 or 1. That is correct and it does the work Edit span does for every distance.

### Insight

At most one edit means you can afford a single mismatch. Align the strings with two pointers. Spend the edit on the first difference, shifting only the longer side when the lengths differ.

### Walk `pale` against `ple`

- Put the shorter string first: `ple` against `pale`.
- `p` matches. `l` does not match `a`, so skip `a`.
- `l` matches `l`, and `e` matches `e`.

### Cost

One pass, constant extra memory.

## 3. The code

```python
def one_edit(left: str, right: str) -> bool:
    # One mismatch spends the only edit. A second mismatch is too many.
    if abs(len(left) - len(right)) > 1:
        return False
    if len(left) > len(right):
        left, right = right, left
    short_index = 0
    long_index = 0
    used = False
    while short_index < len(left) and long_index < len(right):
        if left[short_index] == right[long_index]:
            short_index += 1
            long_index += 1
            continue
        if used:
            return False
        used = True
        if len(left) == len(right):
            short_index += 1
        long_index += 1
    return True
```

## Follow-ups

What do you return if the caller allows one transposition of adjacent characters as an edit too?

How would you report which edit was used, instead of only the boolean?
