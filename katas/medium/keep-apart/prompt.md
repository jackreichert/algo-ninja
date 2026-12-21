# Keep apart

Split `text` into as many contiguous parts as possible so that each letter appears in only one part. Return the lengths of those parts, from left to right.

A valid boundary cannot separate two occurrences of the same letter. You may not reorder the characters, and you may not drop any. The parts cover the string exactly. An empty string has no parts.

## Contract

```python
def keep_apart(text: str) -> list[int]:
```

```javascript
export function keepApart(text) {}
```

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

How does appending one letter affect the maximum number of parts? Can it decrease?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 169
```
