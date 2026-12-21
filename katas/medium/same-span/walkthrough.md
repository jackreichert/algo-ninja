# Walkthrough: Same span

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: for each index, the prefix length copied at that index. Index 0 is 0.

### Gotchas

- Writing the full length at index 0 breaks the contract. `aaaa` would start with 4, not 0.
- Stopping at the first match of one character misses the length 3 at index 3 of `aabaab`.

## 2. The solutions

### Slow version

For each index, walk forward while the characters match the prefix. Index 0 stays 0. That is correct and quadratic on a string of identical characters.

### Insight

Keep the segment `[left, right)` that is a known prefix copy and reaches farthest right. Inside it, the answer is at least the answer at the mirrored index, capped by the remaining length of the segment. Then extend by direct compares. If you pass `right`, move the segment.

### Walk `aabaab`

- Index 1 matches 1. Index 2 matches 0.
- Index 3 matches `aab`, length 3.
- Index 4 matches 1. Index 5 matches 0.
- The list is `[0, 1, 0, 3, 1, 0]`.

### Cost

Linear in the length. Each extension advances a right boundary that never moves backward.

## 3. The code

```python
def same_span(text: str) -> list[int]:
    size = len(text)
    if size == 0:
        return []
    span = [0] * size
    left = 0
    right = 0
    for index in range(1, size):
        if index < right:
            span[index] = min(right - index, span[index - left])
        while index + span[index] < size and text[span[index]] == text[index + span[index]]:
            span[index] += 1
        if index + span[index] > right:
            left = index
            right = index + span[index]
    return span
```

## Follow-ups

How do you use this table to find one string inside another?

What is the entry at index 2 of `abab`, and why is it not 0?
