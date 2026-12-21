# Phrase palindrome

Decide whether a phrase reads the same forward and backward once case is ignored and only letters and digits remain.

## What counts

A letter is `a` through `z`, in either case. A digit is `0` through `9`. Every other character is skipped. A space, a comma, a colon, a hyphen, and a period are skipped. They are not turned into other characters.

The characters you keep stay in the order they appear. Skipping does not sort them and does not reverse them.

Case does not matter for a letter. `A` and `a` are the same. A digit has no case. `0` matches `0` and does not match any letter.

The phrase is a palindrome when the kept characters read the same from the front and from the back. The first kept character matches the last. The second matches the second from the end. Continue until the two sides meet. One kept character matches itself. No kept characters also match. There is nothing left that could differ.

## Contract

```python
def phrase_palindrome(text: str) -> bool:
```

```javascript
export function phrasePalindrome(text) {}
```

Return true for a palindrome and false otherwise. Python uses `True` and `False`. JavaScript uses `true` and `false`.

## Examples

```python
phrase_palindrome("A man, a plan, a canal: Panama") is True
phrase_palindrome("race a car") is False
phrase_palindrome("") is True
phrase_palindrome("0P") is False
phrase_palindrome("a") is True
phrase_palindrome("Aa") is True
phrase_palindrome("ab") is False
phrase_palindrome(".,") is True
phrase_palindrome("A b1b a") is True
phrase_palindrome("1-a-2") is False
```

`"A man, a plan, a canal: Panama"` keeps the letters `amanaplanacanalpanama`. The comma, the colon, and the spaces are skipped. The capitals match the same letters in lowercase. That string reads the same backward. The result is true.

`"race a car"` keeps `r, a, c, e, a, c, a, r`. From the back, the fourth character is `a`. From the front, the fourth is `e`. They differ. The result is false.

`""` keeps nothing. The result is true. `".,"` also keeps nothing. The period and the comma are skipped. The result is true.

`"a"` keeps one letter. The result is true. `"Aa"` keeps two letters that match once case is ignored. The result is true. `"ab"` keeps `a` then `b`. The result is false.

`"0P"` keeps both characters. The digit `0` and the letter `P` are different. The result is false.

`"A b1b a"` keeps `a, b, 1, b, a` after case is ignored. The digit stays in the middle. The result is true.

`"1-a-2"` keeps `1, a, 2`. The hyphen is skipped. The digit `1` is not the digit `2`. The result is false.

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
