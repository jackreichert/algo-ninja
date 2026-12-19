# Phrase palindrome

A launch phrase is a palindrome when it reads the same forward and backward. Ignore case. Ignore every character that is not a letter or a digit.

## Contract

```python
def phrase_palindrome(text: str) -> bool:
```

```javascript
export function phrasePalindrome(text) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return `True` when the letters and digits form a palindrome. An empty phrase is a palindrome. A phrase with no letters or digits is a palindrome.

## Examples

```python
phrase_palindrome("A man, a plan, a canal: Panama") is True
phrase_palindrome("race a car") is False
phrase_palindrome("") is True
phrase_palindrome("0P") is False
```

## Constraints

- `0 <= len(text) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

The text arrives from a stream you cannot rewind. Which assumption of your current algorithm breaks? Compare buffering the text with accepting a probabilistic answer.

```bash
uv run dojo test 01
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
