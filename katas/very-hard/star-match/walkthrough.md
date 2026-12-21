# Walkthrough: Star match

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether the whole text matches the whole pattern, with `?` as one character and `*` as a free run.

### Gotchas

- Treating `*` as "the previous character, repeated" is pattern match, kata 146. Here `*` does not look at the character before it.
- Letting `*` match an empty run is required. `""` against `"*"` is true. Forgetting the empty run makes that case false.

## 2. The solutions

### Slow version

Try every way to assign a run of the text to each star. That branches on every star and is exponential.

### Insight

Prefixes are enough. If the pattern unit is a letter or `?`, the last characters must agree and the prefixes before them must match. If the unit is `*`, either that star matches nothing, or it matches the last character of the text and is still available for the rest.

### Walk `"adceb"` against `"*a*b"`

- The first star matches the empty run.
- `a` matches `a`.
- The second star matches `dce`.
- `b` matches `b`.
- The opposite pattern `"a*c?b"` cannot place both the required `c` and a one-character `?` in front of the final `b`.

### Cost

One cell per prefix pair. Quadratic in the two lengths, and the same amount of extra memory.

## 3. The code

```python
def star_match(text: str, pattern: str) -> bool:
    # A star matches any run, including empty. It is not glued to the previous letter.
    text_len = len(text)
    pattern_len = len(pattern)
    reach = [[False] * (pattern_len + 1) for _ in range(text_len + 1)]
    reach[0][0] = True
    for column in range(1, pattern_len + 1):
        if pattern[column - 1] == "*":
            reach[0][column] = reach[0][column - 1]
    for row in range(1, text_len + 1):
        for column in range(1, pattern_len + 1):
            mark = pattern[column - 1]
            if mark == "*":
                reach[row][column] = reach[row][column - 1] or reach[row - 1][column]
            elif mark == "?" or mark == text[row - 1]:
                reach[row][column] = reach[row - 1][column - 1]
    return reach[text_len][pattern_len]
```

## Follow-ups

What would you store if the caller wanted one matching assignment of runs, not only true or false?

How does the table change if `*` may not cross a slash, the way a shell glob often works?
