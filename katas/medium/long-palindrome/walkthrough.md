# Walkthrough: Long palindrome

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the longest palindromic slice, and the earliest start when lengths tie.

### Gotchas

- Keeping the last maximum returns `aba` for `babad`. The contract wants `bab`.
- Forgetting even centers misses `bb` in `cbbd` and returns a single letter.

## 2. The solutions

### Slow version

Try every pair of endpoints and test whether the slice is a palindrome. Keep the longest, and on a tie keep the earlier start. That is correct and cubic.

### Insight

For each index, expand the odd center and the even center. Record the start only when the length is strictly greater than the best length. Left-to-right centers make the first winner the earliest start.

### Walk `babad`

- The first `a` produces `bab`.
- The middle `b` produces `aba` and loses the tie.
- The answer stays `bab`.

### Cost

Every expansion is charged to the length. The total is quadratic.

## 3. The code

```python
def long_palindrome(text: str) -> str:
    # Expand every center and keep the first slice that sets a new maximum length.
    if not text:
        return ""
    start = 0
    best = 1
    length = len(text)

    def expand(left: int, right: int) -> tuple[int, int]:
        while left >= 0 and right < length and text[left] == text[right]:
            left -= 1
            right += 1
        return left + 1, right - 1

    for index in range(length):
        for left, right in (expand(index, index), expand(index, index + 1)):
            size = right - left + 1
            if size > best:
                start = left
                best = size
    return text[start : start + best]
```

## Follow-ups

What would you return if several slices share the length and the caller wants all of them?

How does the expansion change if a letter and its uppercase twin count as the same character?
