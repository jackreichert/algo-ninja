# Prefix tree

Build a prefix tree that distinguishes an exact word match from a prefix match.

## Contract

```python
class PrefixTree:
    def insert(self, word: str) -> None: ...
    def contains(self, word: str) -> bool: ...
    def starts_with(self, prefix: str) -> bool: ...
```

```javascript
export class PrefixTree {
  insert(word) {}
  contains(word) {}
  startsWith(prefix) {}
}
```

Start with no words.

- `insert(word)` stores the entire word, including the empty string if supplied.
- `contains(word)` returns true only for a word that has been inserted.
- `starts_with(prefix)` (`startsWith(prefix)`) returns true for a nonempty prefix if any stored word begins with it. A whole word counts as its own prefix.

The empty prefix always matches, even before any insertions. The empty word matches `contains("")` only after `insert("")`.

## Examples

Insert `apple`. `contains("apple")` is true. `contains("app")` is false. `starts_with("app")` is true. Then insert `app`. `contains("app")` becomes true.

## Constraints

- The examples use lowercase letters. The tree accepts any character the caller inserts.
- Each lookup should take O(k) time for a query of length `k`.

## In the interview

After inserting `car`, `cart` and `cat`, suppose you could delete `car`. Which exact and prefix queries would change? What would change if you then deleted `cart`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 51
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
