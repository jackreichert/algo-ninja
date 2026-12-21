# Walkthrough: Palindrome cuts

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the fewest cuts so every piece is a palindrome.

### Gotchas

- Returning the number of pieces makes a one-cut answer look like 2.
- Charging a cut for a string that is already a palindrome fails `a` and `aaa`.

## 2. The solutions

### Slow version

Try every place to cut and recurse on the suffix when the piece you just cut is a palindrome. That is correct and it repeats prefixes.

### Insight

Build a table of palindromic slices. Then `cuts[end]` starts as `end`, the cost of all singles. If `text[:end + 1]` is a palindrome, the cost is 0. Otherwise every palindromic slice ending at `end` offers one plus the cuts before that slice.

### Walk `aab`

- `aa` costs 0.
- The last letter is a palindrome, so the cost is `0 + 1`.

### Cost

Quadratic time to mark palindromes and quadratic time to place cuts.

## 3. The code

```python
def palindrome_cuts(text: str) -> int:
    # A cut before a palindromic suffix costs one plus the cuts already paid.
    length = len(text)
    if length == 0:
        return 0
    is_pal = [[False] * length for _ in range(length)]
    for end in range(length):
        for start in range(end + 1):
            if text[start] == text[end] and (end - start <= 2 or is_pal[start + 1][end - 1]):
                is_pal[start][end] = True
    cuts = list(range(length))
    for end in range(length):
        if is_pal[0][end]:
            cuts[end] = 0
            continue
        for start in range(1, end + 1):
            if is_pal[start][end]:
                paid = cuts[start - 1] + 1
                if paid < cuts[end]:
                    cuts[end] = paid
    return cuts[-1]
```

## Follow-ups

What would you return if the caller wanted the pieces, not the cut count?

How does the answer change if a cut is free inside a run of the same letter, which the current rule already treats as one palindrome?
