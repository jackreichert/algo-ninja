# Same span

For each index `i` in `text`, return the length of the longest prefix of `text` that is also a prefix of `text[i:]`.

Index 0 is 0, even though the whole string matches itself there. This is not a search for a separate needle. The text is compared with its own suffixes. An empty text returns `[]`.

## Contract

```python
def same_span(text: str) -> list[int]:
```

```javascript
export function sameSpan(text) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
same_span("aabaab") == [0, 1, 0, 3, 1, 0]
same_span("aaaa") == [0, 3, 2, 1]
same_span("") == []
```

Index 0 is 0 by contract. In `aabaab`, index 3 starts `aab`, which matches the prefix `aab`, so the length is 3, not 1. In `aaaa`, index 1 matches three `a`s, the longest prefix that still fits.

## Constraints

- Index 0 is always 0 when the text is nonempty.
- The match must be a prefix of the whole text and a prefix of the suffix that starts at `i`.
- An empty text returns `[]`.

## In the interview

The border table in needle scan stores a fallback for one pattern. What does this list store at every index of the text itself?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 116
```
