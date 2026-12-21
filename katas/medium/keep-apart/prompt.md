# Keep apart

Split `text` into as many contiguous parts as possible so that each letter appears in only one part. Return the lengths of those parts, from left to right.

A letter that shows up again later glues the part shut until that later index. You may not reorder the characters, and you may not drop any. The parts cover the string exactly. An empty string has no parts.

## Contract

```python
def keep_apart(text: str) -> list[int]:
```

```javascript
export function keepApart(text) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
keep_apart("ababcbacadefegdehijhklij") == [9, 7, 8]
keep_apart("a") == [1]
keep_apart("aba") == [3]
keep_apart("ab") == [1, 1]
```

In the long string, `a` still appears inside the first nine characters, so the first part cannot end before that last `a`. The next seven characters hold `d`, `e`, `f`, and `g` and nothing from outside them. The last eight hold the rest. `"aba"` cannot be split, because the two `a`s would land in different parts. `"ab"` uses two letters once each, so it splits into two parts of length 1.

## Constraints

- `text` is lowercase letters.
- Parts are contiguous, nonempty, and cover the string in order.
- Each letter occurs in at most one part. Maximize the number of parts.

## In the interview

The last index of each letter is enough. Why does extending the current end to that index, and cutting when the scan catches up, maximize the number of parts?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 169
```
