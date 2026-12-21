# Walkthrough: Counted thread

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: how many subsequences of `text` spell `word`.

### Gotchas

- Requiring a contiguous slice makes `rabbbit` and `rabbit` return 0. Skips are allowed.
- Updating the row from the front lets one character of `text` fill several prefixes at once and over-counts.

## 2. The solutions

### Slow version

Recurse on the remaining text and the remaining word, adding the skip branch and the take branch. That is correct and exponential without memory.

### Insight

`ways[j]` is the number of ways to form `word[:j]`. It starts at 1 for the empty prefix. For each character of `text`, walk `j` from the end downward. When the characters match, add `ways[j - 1]` into `ways[j]`.

### Walk the `b`s in `rabbbit`

- One `b` starts the first `b` of `rabbit`.
- Later `b`s can extend that prefix or start a new placement.
- The two `b`s the word needs can be chosen from the three `b`s in three ways.

### Cost

The product of the two lengths. One row.

## 3. The code

```python
def counted_thread(text: str, word: str) -> int:
    # Walk the word from the end so one text letter updates every match once.
    if word == "":
        return 1
    ways = [0] * (len(word) + 1)
    ways[0] = 1
    for char in text:
        for index in range(len(word), 0, -1):
            if word[index - 1] == char:
                ways[index] += ways[index - 1]
    return ways[-1]
```

## Follow-ups

What do you change if the caller wants the count modulo a prime, because the number can be huge?

How does the row change if the subsequence must be contiguous after all?
