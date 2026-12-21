# Alien order

`words` are sorted in an alien alphabet. Return the smallest ordinary-alphabet string of the distinct letters that respects every precedence.

The order must include even letters that occur only once. Among valid orders, return the lexicographically smallest under ordinary alphabetical order. A cycle, or a longer word placed before its own prefix, returns `""`.

## Contract

```python
def alien_order(words: list[str]) -> str:
```

```javascript
export function alienOrder(words) {}
```

## Examples

```python
alien_order(["wrt", "wrf", "er", "ett", "rftt"]) == "wertf"
alien_order(["z", "x"]) == "zx"
alien_order(["z", "x", "z"]) == ""
```

`z` before `x` means `z` comes before `x` in the alien order, so the string is `zx`, not ordinary `xz`. The cycle `z`, `x`, `z` returns an empty string. A single word such as `cba` has no precedence, so the smallest string of its letters is `abc`.

## Constraints

- Leave the input data unchanged.
- Compare neighboring words at the first character that differs. That pair is one precedence.
- A longer word before its own prefix is invalid.
- Among valid orders, return the one that is smallest in the ordinary alphabet.

## In the interview

Can two distinct alphabets explain the same words? How would you test the tie rule?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 109
```
