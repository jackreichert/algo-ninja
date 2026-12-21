# Walkthrough: Keep apart

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the maximum number of contiguous parts, reported as their lengths, so each letter lives in one part.

### Gotchas

- Cutting before a letter's last occurrence puts that letter in two parts. `"aba"` is the small case.
- Cutting only at the end of the whole string is legal and too coarse. The contract wants as many parts as possible.

## 2. The solutions

### Slow version

Try every set of cut positions and test the letter sets. That is exponential in the length.

### Insight

Last indexes tell you the obligation of each letter. One forward pass extends the current obligation and cuts whenever the index equals it. Each cut is the earliest legal one, so the number of parts is maximal.

### Walk `"aba"` and `"ab"`

- In `"aba"` the last `a` is index 2. The end stretches to 2 immediately, and the only cut is the whole string. Lengths `[3]`.
- In `"ab"` each letter's last index is its own index. Two cuts. Lengths `[1, 1]`.

### Cost

One pass to record last indexes and one pass to cut. Linear in the length of the text.

## 3. The code

```python
def keep_apart(text: str) -> list[int]:
    last = {mark: index for index, mark in enumerate(text)}
    parts: list[int] = []
    start = 0
    end = 0
    for index, mark in enumerate(text):
        if last[mark] > end:
            end = last[mark]
        if index == end:
            parts.append(end - start + 1)
            start = index + 1
    return parts
```

## Follow-ups

What would you return if a part also had to stay under a maximum length?

How would the cuts change if a letter were allowed in two parts as long as those parts were not adjacent?
