# Prefix tree

Store words so you can ask two questions quickly: is this whole word present, and does any stored word start with this prefix?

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`insert` stores a word. `contains` is true only when that exact word was inserted. `starts_with` is true when some inserted word begins with `prefix`.

`starts_with("")` is true on an empty tree. `contains("")` is true only after `insert("")`.

## Examples

Insert `apple`. `contains("apple")` is true. `contains("app")` is false. `starts_with("app")` is true. Then insert `app`. `contains("app")` becomes true.

## Constraints

- The examples use lowercase letters. The tree accepts any character the caller inserts.
- A lookup walks the length of the query.

## In the interview

Add deletion to the prefix tree. After inserting `car`, `cart` and `cat`, which nodes can you remove when deleting `car`? What changes if you delete `cart` next?

```bash
uv run dojo test 51
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
