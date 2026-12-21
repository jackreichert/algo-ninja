# Alien order

`words` are sorted in an alien alphabet. Return the smallest ordinary-alphabet string of the distinct letters that respects every precedence.

Rollout order, kata 56, reads explicit edges. Here the edges are hidden in neighboring words. When several unused letters could be next, take the one earliest in the ordinary alphabet. A cycle, or a longer word placed before its own prefix, returns `""`.

## Contract

```python
def alien_order(words: list[str]) -> str:
```

```javascript
export function alienOrder(words) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
alien_order(["wrt", "wrf", "er", "ett", "rftt"]) == "wertf"
alien_order(["z", "x"]) == "zx"
alien_order(["z", "x", "z"]) == ""
```

`z` before `x` means `z` comes before `x` in the alien order, so the string is `zx`, not ordinary `xz`. The cycle `z`, `x`, `z` returns an empty string. A single word such as `cba` has no precedence, so the smallest string of its letters is `abc`.

## Constraints

- Compare neighboring words at the first character that differs. That pair is one precedence.
- A longer word before its own prefix is invalid.
- Among valid orders, return the one that is smallest in the ordinary alphabet.

## In the interview

Rollout order is handed the edges. Where do you read an edge when all you have is a sorted word list?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 109
```
