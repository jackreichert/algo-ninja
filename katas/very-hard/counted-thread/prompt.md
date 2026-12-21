# Counted thread

Return how many distinct subsequences of `text` equal `word`. A subsequence keeps the relative order and may skip characters. Common thread is the length of one shared subsequence. This counts the ways to build one fixed word.
The empty word is 1 way, including when `text` is empty: take nothing. A nonempty word inside an empty text is 0. Different choices of indexes are different ways, even when the letters look the same.

## Contract

```python
def counted_thread(text: str, word: str) -> int:
```

```javascript
export function countedThread(text, word) {}
```

## Examples

```python
counted_thread("rabbbit", "rabbit") == 3
counted_thread("abc", "") == 1
counted_thread("", "a") == 0
```

`rabbit` is not a contiguous slice of `rabbbit`. It is a subsequence that drops one of the three `b`s. There are three choices for which `b` to drop, so the count is 3, not 1 and not 0.

## Constraints

- `text` is at most a few thousand characters. The word may be longer than the text.
- Count subsequences, not slices. Skips are allowed.
- The empty word returns 1.
- The count is exact. It may pass 2^53. In JavaScript, return a number while it fits in a safe integer, and a bigint after that.

## In the interview

How much can one repeated letter change the number of ways to form a word?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 145
```
