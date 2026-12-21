# Walkthrough: Word break

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether the whole text is a concatenation of dictionary words, with reuse allowed.

### Gotchas

- Taking the longest match and never backtracking rejects `cars` with `car`, `ca`, and `rs`.
- An empty text is true. It is not a search for the empty word inside the dictionary.

## 2. The solutions

### Slow version

Recurse from each reachable index, trying every word that matches the text there. That is correct and it repeats the same suffixes.

### Insight

`reachable[i]` is true when `text[:i]` is a concatenation. For each end, scan earlier starts. A start that is reachable and whose slice is in the set makes the end reachable. Stop scanning that end once one start works.

### Walk `leetcode`

- Index 0 is true.
- `leet` turns index 4 true.
- `code` turns index 8 true.

### Cost

The text length squared, times a hash of the slice, plus the set of words.

## 3. The code

```python
def word_break(text: str, words: list[str]) -> bool:
    # A true cell means some earlier split reached this index.
    word_set = set(words)
    reachable = [False] * (len(text) + 1)
    reachable[0] = True
    for end in range(1, len(text) + 1):
        for start in range(end):
            if reachable[start] and text[start:end] in word_set:
                reachable[end] = True
                break
    return reachable[-1]
```

## Follow-ups

What would you store if the caller wanted one actual split, not only the boolean?

How does the row change if each word may be used only once?
