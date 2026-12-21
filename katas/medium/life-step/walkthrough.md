# Walkthrough: Life step

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the next Life board, counted from the input only.

### Gotchas

- Counting the cell itself makes every live cell look like it has one extra neighbor.
- Writing into the input before the scan finishes changes later neighbor counts.

## 2. The solutions

### Slow version

For each cell, walk the eight directions on a copy of the board and apply the rule. That is the whole answer.

### Insight

The rule is local. `neighbors == 3` makes the next cell live whether it was live or dead. A live cell also stays when `neighbors == 2`. Everything else is dead. Build those bits into a new grid.

### Walk the sample's left-middle cell

- The cell at row 1, column 0 is `0`.
- Its in-board neighbors include the top `1` and the two live cells on row 2. That is three.
- Three live neighbors birth a dead cell, so the result writes `1`.

### Cost

Every cell looks at a constant neighborhood. Time is proportional to the number of cells, and the result is a new board.

## 3. The code

```python
def life_step(board: list[list[int]]) -> list[list[int]]:
    # Counts come from the input. A cell just written is not a neighbor yet.
    rows = len(board)
    cols = len(board[0]) if rows else 0

    def alive(row, col):
        if 0 <= row < rows and 0 <= col < cols:
            return board[row][col]
        return 0

    out = []
    for row in range(rows):
        line = []
        for col in range(cols):
            neighbors = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if dr or dc:
                        neighbors += alive(row + dr, col + dc)
            if board[row][col] == 1:
                line.append(1 if neighbors in (2, 3) else 0)
            else:
                line.append(1 if neighbors == 3 else 0)
        out.append(line)
    return out
```

## Follow-ups

What does a lone `1` on a board become, and why?

How would you run `k` steps without keeping every intermediate board if the caller only wants the last one?
