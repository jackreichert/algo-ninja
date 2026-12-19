# Walkthrough: Common thread

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Return the length of the longest subsequence shared by two strings. The letters stay in order. Other letters may sit between them.

### Gotchas

- Zeroing the run when two letters differ. That solves the shared stretch of neighbors, which is a substring.
- On a match, also trying the skip cells and then adding them to the diagonal. The match already used both letters.
- Off-by-one on the prefixes. Row 0 and column 0 are empty prefixes, and they stay 0.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every way to align the two strings. From each pair of indexes, either take a match and move both forward, or skip one string. Without memory, the same pair of indexes is solved again and again.

### Insight

Let the cell at row i and column j be the best thread inside the first i letters of the left string and the first j letters of the right string. If those two letters match, the cell is one plus the diagonal. If they differ, the cell is the better of the cell above and the cell to the left. Fill the rows from the empty prefixes outward.

### Walk `ac` inside `abc`

The empty prefixes are 0. `a` matches `a`, so that cell is 1. `a` against `b` and `a` against `c` stay 1, copied from the left. `c` against `a` and `c` against `b` copy the 1 from above. `c` matches `c`, so that cell is 1 plus the diagonal 1.

The answer is 2. `ace` inside `abcde` grows the same way and finishes at 3.

### Cost

- Time: O(n * m) for the two lengths.
- Memory: O(n * m) for the table. Two rows are enough, and that is a follow-up.

## 3. The code

Write the best version on the sheet. The lesser version is here because an interview still asks to see it.

### Best solution

```python
def common_thread(left: str, right: str) -> int:
    rows = len(left)
    cols = len(right)
    table = [[0] * (cols + 1) for _ in range(rows + 1)]
    for row in range(1, rows + 1):
        for col in range(1, cols + 1):
            if left[row - 1] == right[col - 1]:
                table[row][col] = table[row - 1][col - 1] + 1
            else:
                table[row][col] = max(table[row - 1][col], table[row][col - 1])
    return table[rows][cols]
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `common_thread`. This walk is the idea before the table. It is correct and exponential. Do not run it on the long labels.

```python
def common_thread_slow(left, right):
    def walk(i, j):
        if i == len(left) or j == len(right):
            return 0
        if left[i] == right[j]:
            return 1 + walk(i + 1, j + 1)
        return max(walk(i + 1, j), walk(i, j + 1))

    return walk(0, 0)
```

## Follow-ups

- Return one shared thread, not only the length. Walk back from the corner: a diagonal step records a letter.
- Neighbors only: a match adds to the diagonal, and a miss stores 0.
- Keep the previous row and the current row. The rest of the table is unused once a row is finished.

## Close the interview

"On a match I take one plus the diagonal. Otherwise I take the better of the cell above and the cell to the left."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
