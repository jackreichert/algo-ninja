# Palindrome count

Count the palindromic slices of `text`. A slice is contiguous. Single letters count. Overlapping slices count separately.
The empty string has 0 slices. You return the count, not the slices. Two slices that cover the same letters in different places are different slices.

## Contract

```python
def palindrome_count(text: str) -> int:
```

```javascript
export function palindromeCount(text) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
palindrome_count("abc") == 3
palindrome_count("aaa") == 6
palindrome_count("") == 0
```

`abc` has only its three letters. `aaa` has three letters, two different slices of `aa`, and one `aaa`, which is 6. The two `aa` slices overlap, and both count.

## Constraints

- The string is at most a few thousand characters.
- Count every palindromic slice, including length 1.
- An empty string returns 0.

## In the interview

Singles count, and so do overlapping pairs. How many slices does `aaa` contribute beyond its three letters, and why are those extra slices not the same one?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 142
```
