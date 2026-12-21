# Digit words

Digits `2` through `9` map to letters as on a phone: 2 is `abc`, 3 is `def`, 4 is `ghi`, 5 is `jkl`, 6 is `mno`, 7 is `pqrs`, 8 is `tuv`, and 9 is `wxyz`. Return every word the digit string can spell, sorted.

Each digit contributes exactly one letter. This is not a subset of the letters. An empty digit string returns `[]`, not a list holding an empty word. `7` has four letters, including `s`.

## Contract

```python
def digit_words(digits: str) -> list[str]:
```

```javascript
export function digitWords(digits) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
digit_words("23") == ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]
digit_words("") == []
digit_words("7") == ["p", "q", "r", "s"]
```

`23` is nine words, three letters times three letters. Walking each digit's letters in order already yields alphabetical order: every word starting with `a`, then `b`, then `c`. `7` returns four words, not three.

## Constraints

- Digits are `2` through `9`, or the string is empty.
- The result is sorted ascending.
- An empty digit string returns `[]`.

## In the interview

Each digit is a small menu of letters. What do you append when the digit string is exhausted?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 118
```
