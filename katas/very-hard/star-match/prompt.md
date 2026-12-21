# Star match

`text` is the string that must be covered. `pattern` is letters, `?`, and `*`. The match succeeds only when every character of `text` is used, and every unit of `pattern` is used.

`?` stands for one character. `*` stands for any run, including an empty run. The star is its own unit. It is not pattern match, kata 146, where a star repeats the unit written before it. An empty pattern matches only an empty text. A pattern of only stars can match an empty text.

## Contract

```python
def star_match(text: str, pattern: str) -> bool:
```

```javascript
export function starMatch(text, pattern) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
star_match("adceb", "*a*b") is True
star_match("acdcb", "a*c?b") is False
star_match("", "*") is True
star_match("abc", "") is False
```

`"*"` matches `""` because a star is allowed to be an empty run. `"a*c?b"` does not match `"acdcb"`: once `a` and the final `b` are fixed, the star and the single `?` cannot account for `cdc`.

## Constraints

- `text` and `pattern` are at most a few hundred characters.
- `?` is one character. `*` is any run and is not glued to the previous character.
- The whole text and the whole pattern must be consumed.

## In the interview

Pattern match, kata 146, ties `*` to the previous unit. What changes in the recurrence when a star may match a run by itself?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 147
```
