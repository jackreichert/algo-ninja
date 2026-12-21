# Walkthrough: Roll hash

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: every start index, overlaps included. An empty needle is `[]`.

### Gotchas

- Skipping ahead by the needle length misses the overlap at index 1 of `aaaa`.
- Trusting the hash alone can accept a collision. Compare the slice.

## 2. The solutions

### Slow version

Check every start with a slice compare. That is correct and proportional to the product of the lengths.

### Insight

Hash the needle and the first window. Slide with the usual base: subtract the leaving character times the place value, multiply by the base, and add the new character, all modulo a prime. On a hash hit, compare characters. Advance by one so overlaps survive.

### Walk `aaaa`, needle `aa`

- Index 0 matches. Index 1 matches. Index 2 matches.
- The starts are `[0, 1, 2]`.

### Cost

Expected linear in the haystack, plus the confirms. A confirm is needed on every real hit and on a rare collision.

## 3. The code

```python
def roll_hash(haystack: str, needle: str) -> list[int]:
    if needle == "" or len(needle) > len(haystack):
        return []
    base = 256
    mod = 1_000_000_007
    width = len(needle)
    high = pow(base, width - 1, mod)
    needle_hash = 0
    window = 0
    for index in range(width):
        needle_hash = (needle_hash * base + ord(needle[index])) % mod
        window = (window * base + ord(haystack[index])) % mod
    starts: list[int] = []
    if window == needle_hash and haystack[:width] == needle:
        starts.append(0)
    for index in range(width, len(haystack)):
        window = (window - ord(haystack[index - width]) * high) % mod
        window = (window * base + ord(haystack[index])) % mod
        start = index - width + 1
        if window == needle_hash and haystack[start : start + width] == needle:
            starts.append(start)
    return starts
```

## Follow-ups

What would you return if the caller wanted only the first index, or `-1`?

How does needle scan, kata 71, avoid the confirm step?
