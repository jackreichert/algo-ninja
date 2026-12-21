# Prefix tree

Store words so you can tell an exact word from a shared beginning.

## What you are building

A prefix tree stores words one character at a time. Characters that several words share are one path. The word `app` and the word `apple` share the characters `a`, `p`, `p`. They do not become the same word.

A path is a beginning. An inserted word has an end mark on the node where that word stops. Walking the characters is not the same as having the end mark.

```text
(root)
  a
   p
    p
     *        end of "app", only after insert("app")
      l
       e
        *     end of "apple"
```

`contains` asks whether that exact word was inserted. A beginning of a longer word is not a stored word until you insert it too.

`starts_with` asks whether any stored word begins with those characters. A whole stored word counts as a beginning of itself. A string longer than every stored word does not match.

The empty beginning matches every word, including the case where no word is stored yet. The empty word is a real word only after you insert it. It is not implied by the empty beginning.

Any character the caller inserts is part of the word. The examples use lowercase letters. The tree is not limited to those letters.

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

- `insert(word)` stores the whole word, including the empty string when that is the word. Inserting a word that is already stored leaves it stored.
- `contains(word)` is true only when that exact word has been inserted.
- `starts_with(prefix)` (`startsWith` in JavaScript) is true when some stored word begins with `prefix`.

`starts_with("")` is true before any insertion. `contains("")` is false until `insert("")`.

The order you insert does not change the answers, except that a word is absent until its own insert. Inserting a short word after a longer one does not erase the longer one. Inserting a longer word does not mark the short beginning as stored.

## Examples

A new tree: `starts_with("")` is true. `contains("")` is false. `contains("app")` is false. `starts_with("app")` is false.

Insert `apple`. `contains("apple")` is true. `starts_with("apple")` is true. `starts_with("app")` is true. `contains("app")` is false. `starts_with("b")` is false.

Then insert `app`. `contains("app")` becomes true. `contains("apple")` stays true.

Insert `""` into a new tree. `contains("")` is true. `starts_with("")` is true. `contains("a")` is false. The empty word does not make `"a"` a stored word or a stored beginning.

Insert `cart`, then `car`, then `car` again. `contains("cart")` is true. `contains("car")` is true. `starts_with("ca")` is true. `contains("ca")` is false. The second insert of `car` does not remove `cart`.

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
