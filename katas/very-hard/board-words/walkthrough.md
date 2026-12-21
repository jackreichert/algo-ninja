# Walkthrough: Board words

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the sorted unique words that a 4-connected path can spell, without reusing a cell.

### Gotchas

- A diagonal neighbor is not a move. `rain` is the example that punishes that shortcut.
- Marking a cell and forgetting to restore it makes a later word fail, and it changes the caller's board.

## 2. The solutions

### Slow version

For each word, search from every cell with a fresh set of used cells, the same search as letter path. That is correct and it repeats shared prefixes.

### Insight

Insert every word into a trie. From each cell, walk only the trie branches that match the letter under you. Record a word when the node says one ends there, then keep walking because a longer word may continue.

### Walk `oath` on the sample

- Start on `o`. The trie follows `o`, then `a`, then `t`, then `h`.
- The `h` node ends `oath`, so the word is kept.
- The cells are restored on the way back. `pea` never finds a `p`.

### Cost

Building the trie is proportional to the total letters in `words`. The search branches with the board, pruned by the trie.

## 3. The code

```python
def board_words(board: list[list[str]], words: list[str]) -> list[str]:
    # A trie shares prefixes. The search puts each letter back when it retreats.
    if not board or not board[0]:
        return []
    root: dict = {}
    for word in words:
        if word == "":
            continue
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node["$"] = word
    rows = len(board)
    cols = len(board[0])
    found: set[str] = set()

    def walk(row: int, col: int, node: dict) -> None:
        char = board[row][col]
        nxt = node.get(char)
        if nxt is None:
            return
        hit = nxt.get("$")
        if hit is not None:
            found.add(hit)
        board[row][col] = "#"
        for next_row, next_col in (
            (row + 1, col),
            (row - 1, col),
            (row, col + 1),
            (row, col - 1),
        ):
            if (
                0 <= next_row < rows
                and 0 <= next_col < cols
                and board[next_row][next_col] != "#"
            ):
                walk(next_row, next_col, nxt)
        board[row][col] = char

    for row in range(rows):
        for col in range(cols):
            walk(row, col, root)
    return sorted(found)
```

## Follow-ups

What changes if a word may be spelled more than once and the caller wants the count, not the sorted list?

How would you reject a board whose rows have different lengths before the search starts?
