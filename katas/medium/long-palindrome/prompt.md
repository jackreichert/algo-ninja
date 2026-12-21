# Long palindrome

Return the longest palindromic slice of `text`. A slice is contiguous. A single letter is a palindrome.
Ties take the earliest start. A later slice of the same length does not replace it. The empty string returns `""`.

## Contract

```python
def long_palindrome(text: str) -> str:
```

```javascript
export function longPalindrome(text) {}
```

## Examples

```python
long_palindrome("babad") == "bab"
long_palindrome("cbbd") == "bb"
long_palindrome("") == ""
```

`babad` contains `bab` and `aba`, both length 3. `bab` starts earlier, so it wins. `cbbd` has no length-3 palindrome. The even slice `bb` is longer than either single letter.

## Constraints

- The string is at most a few thousand characters.
- Keep the earliest start when two slices share the maximum length.
- Return the slice itself, not the length.

## In the interview

Give an input where returning the last maximum would change the result.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 141
```
