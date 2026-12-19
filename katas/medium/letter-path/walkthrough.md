# Walkthrough: Letter path

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Whether the word is a path of side-by-side cells, each cell used once. An empty word is present. The board is not changed.

### Gotchas

- Leaving a cell marked after a failed path. A different start may need it.
- Allowing a diagonal step.
- Reusing a cell in one path, which makes `ABA` true on a board with one `A`.
- Treating a two-code-unit character as one cell without checking the code-point length.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Enumerate every simple path and compare it to the word. That is correct and explores paths that already mismatch the next letter.

### Insight

Depth-first search from each cell. The path matches the word one letter at a time, marks the cell, tries four neighbors, then clears the mark on the way back.

### Walk

Board `A B / C D`. `ABD` starts at `A`, steps to `B`, steps down to `D`. `ABC` reaches `B` and has no neighbor `C` that is unused. `ABA` would step back to `A`, which is marked.

### Cost

- Time: in the worst case, exponential in the word length, times the number of cells.
- Memory: O(rows * cols) for the marks, plus the recursion.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def letter_path(board: list[list[str]], word: str) -> bool:
    letters = list(word)
    if not board or not board[0]:
        return letters == []
    width = len(board[0])
    if any(len(row) != width for row in board):
        raise ValueError("ragged")
    for row in board:
        for cell in row:
            if len(cell) != 1:
                raise ValueError("cell")
    if not letters:
        return True
    used = [[False] * width for _ in board]

    def walk(row: int, col: int, index: int) -> bool:
        if index == len(letters):
            return True
        if not (0 <= row < len(board) and 0 <= col < width):
            return False
        if used[row][col] or board[row][col] != letters[index]:
            return False
        used[row][col] = True
        found = (
            index + 1 == len(letters)
            or walk(row + 1, col, index + 1)
            or walk(row - 1, col, index + 1)
            or walk(row, col + 1, index + 1)
            or walk(row, col - 1, index + 1)
        )
        # Undo the mark. A later start may need this cell.
        used[row][col] = False
        return found

    return any(walk(row, col, 0) for row in range(len(board)) for col in range(width))
```

This is the same code as `reference.py`.

## Follow-ups

- Many words share the board. A prefix tree of the words lets one walk reject a prefix that no word uses.
- The path may use a cell twice. Drop the mark. Say what new words become true.

## Close the interview

"I start at every cell. I mark the cell, step to a matching neighbor, and I clear the mark when that path comes back."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
