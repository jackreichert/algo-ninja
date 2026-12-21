# Walkthrough: Pattern match

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether the pattern matches the entire text. A star repeats the previous unit.

### Gotchas

- Treating `*` as a glob, meaning any run, accepts strings a repeating letter cannot cover.
- Matching a prefix and ignoring a leftover tail makes `a` look true for `aa`. The whole text has to be consumed.

## 2. The solutions

### Slow version

Recurse on the remaining text and the remaining pattern. On a star, try zero repetitions and, when the character matches, one more repetition. That is correct and it repeats prefixes.

### Insight

`ok[row][col]` means the first `row` characters match the first `col` characters of the pattern. A star looks two back to drop its unit, and one up to repeat the unit when the current character agrees. A letter or a dot looks one up and one back.

### Walk `c*a*b` on `aab`

- `c*` matches empty.
- `a*` grows across both `a`s.
- The final `b` matches. The corner is true.

### Cost

The product of the two lengths. One table.

## 3. The code

```python
def pattern_match(text: str, pattern: str) -> bool:
    # A star repeats the previous unit, including a dot. The match covers the whole text.
    rows = len(text)
    cols = len(pattern)
    ok = [[False] * (cols + 1) for _ in range(rows + 1)]
    ok[0][0] = True
    for col in range(2, cols + 1):
        if pattern[col - 1] == "*":
            ok[0][col] = ok[0][col - 2]
    for row in range(1, rows + 1):
        for col in range(1, cols + 1):
            token = pattern[col - 1]
            if token == "*" and col >= 2:
                ok[row][col] = ok[row][col - 2]
                unit = pattern[col - 2]
                if unit == "." or unit == text[row - 1]:
                    ok[row][col] = ok[row][col] or ok[row - 1][col]
            elif token == "." or token == text[row - 1]:
                ok[row][col] = ok[row - 1][col - 1]
    return ok[rows][cols]
```

## Follow-ups

What changes if `*` may stand alone and means any run, the way a glob star does?

How would you report the spans each star consumed for one successful match?
