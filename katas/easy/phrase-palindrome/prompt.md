# Phrase palindrome

Decide whether a phrase reads the same forward and backward when you ignore case and skip everything except letters and digits.

## Contract

```python
def phrase_palindrome(text: str) -> bool:
```

```javascript
export function phrasePalindrome(text) {}
```

Return `True` for a palindrome and `False` otherwise. If no letters or digits remain, return `True`. This includes the empty string.

## Examples

```python
phrase_palindrome("A man, a plan, a canal: Panama") is True
phrase_palindrome("race a car") is False
phrase_palindrome("") is True
phrase_palindrome("0P") is False
```

In `"0P"`, both characters count. The digit `0` and the letter `P` differ.

## Constraints

- `0 <= len(text) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Suppose the text arrives once, one character at a time. Can you still guarantee an exact answer with the same memory limit? Explain why.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 01
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
