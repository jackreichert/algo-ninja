# Word break

Return whether `text` can be split into a sequence of words from `words`. Words may be reused. The pieces concatenate back to `text` with nothing left over.
An empty text is true, even when `words` is empty. A nonempty text with no usable word is false. Order in `words` does not matter. A greedy longest word can get stuck, and a shorter earlier word may be the one that works.

## Contract

```python
def word_break(text: str, words: list[str]) -> bool:
```

```javascript
export function wordBreak(text, words) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `true` and `false`.

## Examples

```python
word_break("leetcode", ["leet", "code"]) is True
word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]) is False
word_break("", ["a"]) is True
```

`leetcode` is `leet` plus `code`. `catsandog` can use `cats`, `cat`, `sand`, `and`, and `dog` as pieces, and the leftover letters still never form a word from the list. The empty text needs no pieces.

## Constraints

- `text` is at most a few thousand characters. Words are lowercase.
- A word may be used many times.
- Return a boolean. Do not change `words`.

## In the interview

A greedy longest word can stick. What boolean row lets a shorter earlier word keep a later split alive?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 139
```
