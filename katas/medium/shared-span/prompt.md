# Shared span

Return the length of the longest slice that appears in both `left` and `right`. The slice is contiguous in each string. Common thread, kata 80, may skip characters. This span may not.
Characters match exactly. Either string empty returns 0. You return the length, not the slice. Ties of equal length stay the same number.

## Contract

```python
def shared_span(left: str, right: str) -> int:
```

```javascript
export function sharedSpan(left, right) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
shared_span("zxabcdezy", "yzabcdezx") == 6
shared_span("abc", "def") == 0
shared_span("", "a") == 0
```

Both strings contain `abcdez`, six characters in a row. A subsequence could keep an extra letter by skipping, and that longer skip is not a span. `abc` and `def` share nothing. An empty string shares nothing.

## Constraints

- Each string is at most a few thousand characters.
- Match code points exactly. Case matters.
- Return a length. Do not change the strings.

## In the interview

Common thread adds a match onto the best skip behind it. What does a match add onto here, and what do you store when the characters differ?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 125
```
