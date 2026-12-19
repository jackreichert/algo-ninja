# Walkthrough: Edit span

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The fewest insertions, deletions, and replacements that turn one label into the other. Code points, not UTF-16 units in JavaScript.

### Gotchas

- Charging for a matching character.
- Using only a replacement and forgetting that deleting from one label is inserting into the other.
- Indexing JavaScript strings by code unit, so a character outside the basic plane counts as two.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Recurse on the two suffixes, with three branches when the characters differ. That is correct and exponential without a memory of the pairs you have already scored.

### Insight

`cost(i, j)` is the cost of the first `i` characters of the left label and the first `j` of the right. A match copies the diagonal. A mismatch is one plus the min of the cell above (delete), the cell to the left (insert), and the diagonal (replace).

### Walk

`kit` to `sit`. The first characters differ, so a replacement is on the table, and the remaining `it` matches `it` at cost 0. The total is 1. `abc` to `ac` deletes `b` and matches the other two, also 1.

### Cost

- Time: O(len(left) * len(right)).
- Memory: O(len(right)) if you keep only the previous row. The full table is easier to walk back from.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def edit_span(left: str, right: str) -> int:
    rows = len(left) + 1
    cols = len(right) + 1
    previous = list(range(cols))
    for row in range(1, rows):
        current = [row]
        for col in range(1, cols):
            if left[row - 1] == right[col - 1]:
                # Equal characters cost nothing. Copy the diagonal.
                current.append(previous[col - 1])
            else:
                current.append(1 + min(previous[col], current[col - 1], previous[col - 1]))
        previous = current
    return previous[-1]
```

This is the same code as `reference.py`.

## Follow-ups

- Return the edits, not the count. Walk from the corner toward the origin, and record which neighbor produced the cell.
- A transposition of two adjacent characters costs 1. The recurrence gains a case when `left[i] == right[j - 1]` and `left[i - 1] == right[j]`.

## Close the interview

"A match copies the diagonal. A mismatch costs one plus the cheapest of deleting, inserting, or replacing. The corner of that table is the answer."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
