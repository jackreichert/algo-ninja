# Board words

`board` is a grid of lowercase letters. `words` is a list of words. Return the words that can be spelled by a path, each once, sorted. Letter path, kata 75, hunts one word. This hunts the whole list.
A step moves up, down, left, or right. A diagonal touch does not count. A path does not reuse a cell. A prefix is returned only when that prefix is itself in `words`. An empty board returns `[]`. Leave `board` unchanged.

## Contract

```python
def board_words(board: list[list[str]], words: list[str]) -> list[str]:
```

```javascript
export function boardWords(board, words) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
board = [
    ["o", "a", "a", "n"],
    ["e", "t", "a", "e"],
    ["i", "h", "k", "r"],
    ["i", "f", "l", "v"],
]
board_words(board, ["oath", "pea", "eat", "rain"]) == ["eat", "oath"]
```

`rain` fails because the `a` only touches the `r` at a corner. `pea` is not on the board. `eat` and `oath` use side steps, and `eat` sorts first.

## Constraints

- The board is at most 12 by 12. Each cell is one lowercase letter.
- Up to a few hundred words, each a short lowercase string.
- Return each found word once, sorted. Do not change the board.

## In the interview

Letter path can stop at the first hit. What do you share across words so a common prefix is not searched from scratch every time?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 120
```
