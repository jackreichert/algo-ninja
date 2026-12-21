# Wild prefix

`insert(word)` stores a word. `search(pattern)` is true when a stored word matches the pattern. A dot matches one character. Every other character matches itself.

Prefix tree, kata 51, has no wild mark. A prefix is not a whole word: the pattern must use the entire stored word. The empty pattern matches only a stored empty word. Do not treat a dot as a run of characters.

## Contract

```python
class WildPrefix:
    def insert(self, word: str) -> None: ...
    def search(self, pattern: str) -> bool: ...
```

```javascript
export class WildPrefix {
  insert(word) {}
  search(pattern) {}
}
```

## Examples

```python
words = WildPrefix()
words.insert("bad")
words.insert("dad")
words.search("pad") is False
words.search("bad") is True
words.search(".ad") is True
words.search("b.") is False
words.search("...") is True
```

`".ad"` matches `bad` and `dad` because the dot is exactly one character. `"b."` is false because no stored word has length 2. `"..."` matches both stored words.

## Constraints

- Words and patterns use the same characters, plus `.` in a pattern.
- A dot matches one character, never an empty spot and never two characters.
- The match must end where the stored word ends.

## In the interview

How would you test whether a single dot can accidentally match two characters?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 104
```
