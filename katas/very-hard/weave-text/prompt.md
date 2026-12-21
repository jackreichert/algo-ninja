# Weave text

Return whether `text` is an interleaving of `left` and `right`. An interleaving uses every character of both strings, keeps the relative order of each, and may take the next character from either string.
Empty pieces are allowed. If the lengths do not add up, the answer is false before any matching. The empty triple is true.

## Contract

```python
def weave_text(left: str, right: str, text: str) -> bool:
```

```javascript
export function weaveText(left, right, text) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `true` and `false`.

## Examples

```python
weave_text("aabcc", "dbbca", "aadbbcbcac") is True
weave_text("aabcc", "dbbca", "aadbbbaccc") is False
weave_text("", "", "") is True
```

`aadbbcbcac` can be built by taking letters from `aabcc` and `dbbca` without reordering either string. `aadbbbaccc` has the same letters in a run that neither string can supply in order, so it is false.

## Constraints

- Each string is at most a few hundred characters.
- Use every character of `left` and of `right`. Order inside each string stays.
- Return a boolean.

## In the interview

Both strings must be used up, in their own order. Why does a length mismatch answer false before any table, and what does the empty triple return?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 144
```
