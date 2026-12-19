# Letter path

A board is a grid of letters. A word is on the board when its letters sit on cells that share sides, in order. A cell may be used once in that path. Return whether the word is on the board.

## Contract

```python
def letter_path(board: list[list[str]], word: str) -> bool:
```

```javascript
export function letterPath(board, word) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Letters are case-sensitive. An empty word is on every board, including an empty board. Rows share one length. Raise `ValueError` when a row differs, or when a cell is not a single code point.

Do not change `board`.

## Examples

```python
letter_path([["A", "B"], ["C", "D"]], "ABD") is True
letter_path([["A", "B"], ["C", "D"]], "ABC") is False
letter_path([["A", "B"], ["C", "D"]], "ABA") is False
letter_path([["A"]], "") is True
```

`ABD` walks right, then down. `ABC` has no side-step from `B` to `C`. `ABA` would reuse `A`.

## Constraints

- Up to a few dozen rows and columns, and a word of that same order.
- Aim to stop at the first path. Visiting every path is the cost when the word is absent.

## In the interview

The same letter can start many paths. Why must you undo the "used" mark when a path fails, instead of leaving the cell marked for the rest of the search?

```bash
uv run dojo test 75
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
