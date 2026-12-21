# Pattern match

Return whether `pattern` matches the whole `text`. A letter matches itself. `.` matches one character. `*` matches zero or more of the previous unit. The previous unit is the letter or dot just before the star.
A star is not a lone wildcard, and it is not 'anything' by itself. `a*` means zero or more `a`s. `.*` means zero or more of any character. Every star in a pattern has a unit before it. The match must cover the whole text, not a slice in the middle.

## Contract

```python
def pattern_match(text: str, pattern: str) -> bool:
```

```javascript
export function patternMatch(text, pattern) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `true` and `false`.

## Examples

```python
pattern_match("aa", "a") is False
pattern_match("aa", "a*") is True
pattern_match("ab", ".*") is True
pattern_match("aab", "c*a*b") is True
pattern_match("mississippi", "mis*is*p*.") is False
```

`a` matches one `a`, so it does not cover `aa`. `a*` covers `aa` by repeating `a`. `c*a*b` covers `aab` by taking zero `c`s, two `a`s, and one `b`. `mississippi` does not fit `mis*is*p*.`.

## Constraints

- `text` and `pattern` are at most a few hundred characters.
- Every `*` has a letter or a `.` immediately before it.
- The match covers the whole text. Return a boolean.

## In the interview

A star applies to the unit before it. Why can `c*a*b` match `aab`, and why is the pattern `a` not enough for `aa`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 146
```
