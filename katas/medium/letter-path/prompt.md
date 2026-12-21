# Letter path

Return whether `word` can be spelled by a path on the board.

## What a path is

The board is a grid of cells. Each inner list is one row, read left to right. The next list is the row below.

Two cells share a side when one sits directly above, below, left, or right of the other. Cells that touch only at a corner do not share a side. A move cannot go diagonally.

A path is a sequence of cells. Each step moves to a cell that shares a side with the current cell. A path cannot use the same cell twice.

Each cell holds one character, and each step of the path matches one character of the word, in order. A Unicode code point is one character. Match it exactly. `A` is not `a`.

## Contract

```python
def letter_path(board: list[list[str]], word: str) -> bool:
```

```javascript
export function letterPath(board, word) {}
```

You may start at any cell. Return `True` when some path spells `word`. Return `False` when none does.

An empty word matches even on a board with no cells. You take no steps. A nonempty word cannot match a board with no cells.

Raise `ValueError` when the rows have different lengths, or when any cell is not exactly one character. `BB` is two characters. Leave `board` unchanged.

In JavaScript, throw `Error` for `ValueError`. Return `true` or `false`.

## Examples

```text
A B
C D
```

```python
letter_path([["A", "B"], ["C", "D"]], "ABD") is True
letter_path([["A", "B"], ["C", "D"]], "ABC") is False
letter_path([["A", "B"], ["C", "D"]], "ABA") is False
letter_path([["A"]], "") is True
letter_path([], "") is True
letter_path([], "A") is False
```

`ABD` starts at `A`, steps right to `B`, then steps down to `D`. `ABC` would need a step from `B` to `C`. Those cells meet only at a corner. `ABA` would use the `A` cell twice.

```text
A B C
D E F
G H I
```

`ABEHI` is a path: `A` to `B` to `E` to `H` to `I`. `ABEHIA` is not. The only `A` was already used.

```python
letter_path([["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]], "ABEHI") is True
letter_path([["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]], "ABEHIA") is False
```

`letter_path([["A", "BB"]], "A")` raises. `letter_path([["A", "B"], ["C"]], "A")` raises. The second board has a row of length 2 and a row of length 1.

## Constraints

- Up to a few dozen rows and columns, and a word of that same order.
- Aim to stop once you find a complete path.

## In the interview

Give a board where two cells match the first letter but only one leads to a complete word. How would you test that case?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 75
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
