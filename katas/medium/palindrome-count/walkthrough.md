# Walkthrough: Palindrome count

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: how many contiguous palindromic slices the string contains.

### Gotchas

- Forgetting singles makes `abc` return 0. Each letter counts.
- Counting distinct strings instead of slices makes the two `aa` pieces in `aaa` collapse into one. They are different slices.

## 2. The solutions

### Slow version

Test every pair of endpoints. That is correct and cubic.

### Insight

For each center, walk outward while the sides match. Every step that matches is one palindrome. Do this for odd centers and for even centers between letters.

### Walk `aaa`

- Three odd singles, and the middle one also grows through the whole string.
- Two even pairs.
- The total is 6.

### Cost

Quadratic in the length. Constant extra memory.

## 3. The code

```python
def palindrome_count(text: str) -> int:
    # Every center, odd and even, counts each palindrome it can grow.
    count = 0
    length = len(text)
    for center in range(length):
        left = right = center
        while left >= 0 and right < length and text[left] == text[right]:
            count += 1
            left -= 1
            right += 1
        left = center
        right = center + 1
        while left >= 0 and right < length and text[left] == text[right]:
            count += 1
            left -= 1
            right += 1
    return count
```

## Follow-ups

What changes if the caller wants the number of distinct palindromic strings, not the number of slices?

How would you count only the even-length palindromes?
