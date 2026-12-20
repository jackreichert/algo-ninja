# Letter path

Return whether you can spell `word` on the board by moving between cells that share a side.

## Contract

```python
def letter_path(board: list[list[str]], word: str) -> bool:
```

```javascript
export function letterPath(board, word) {}
```

Start at any cell. Match one Unicode code point per cell in order, respecting case. Each move goes up, down, left or right. A path cannot use the same cell twice.

An empty word matches even on an empty board. A nonempty word cannot match a board with no cells.

Raise `ValueError` if rows differ in length or any cell is not a single Unicode code point. Leave `board` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
letter_path([["A", "B"], ["C", "D"]], "ABD") is True
letter_path([["A", "B"], ["C", "D"]], "ABC") is False
letter_path([["A", "B"], ["C", "D"]], "ABA") is False
letter_path([["A"]], "") is True
```

`ABD` walks right, then down. `ABC` would require a diagonal move from `B` to `C`. `ABA` would reuse `A`.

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
