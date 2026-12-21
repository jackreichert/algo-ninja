# Walkthrough: Shared span

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the length of the longest contiguous slice shared by both strings.

### Gotchas

- A common subsequence may be longer. Skipping is Common thread, not this kata.
- The answer is not always in the bottom-right cell. The best span can end in the middle of both strings.

## 2. The solutions

### Slow version

For every start in the left string and every start in the right string, walk forward while the characters match and keep the best length. That is correct and cubic in the worst case.

### Insight

`span[i][j]` is the length of the shared slice that ends at both indexes. It is 0 when the characters differ. It is the diagonal plus one when they match. Only the previous row is required.

### Walk `abcdez` inside the sample

- The `a` cells start at 1.
- Each next match adds one: 2, 3, 4, 5, 6.
- The best recorded is 6.

### Cost

Rows times columns, with two rows of memory if you keep only the previous row.

## 3. The code

```python
def shared_span(left: str, right: str) -> int:
    # A match extends the diagonal. A mismatch starts the span over at 0.
    if not left or not right:
        return 0
    best = 0
    previous = [0] * (len(right) + 1)
    for char in left:
        current = [0] * (len(right) + 1)
        for index, other in enumerate(right):
            if char == other:
                current[index + 1] = previous[index] + 1
                if current[index + 1] > best:
                    best = current[index + 1]
        previous = current
    return best
```

## Follow-ups

What would you store besides the length if the caller wanted one slice, not the length?

How does the table change if a match may also treat a letter and its uppercase twin as the same character?
