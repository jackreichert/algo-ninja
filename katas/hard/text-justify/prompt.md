# Text justify

`words` is a list of words. Pack them into lines of exactly `width` characters. Return the lines.

A line holds as many words as fit, with at least one space between words. Spread the extra spaces across the gaps, and give the leftover spaces to the left gaps first. The last line is left-aligned: one space between words, then trailing spaces until the line has length `width`. A line with one word is that word plus trailing spaces. Every returned line has length `width`.

## Contract

```python
def text_justify(words: list[str], width: int) -> list[str]:
```

```javascript
export function textJustify(words, width) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
text_justify(["This", "is", "an", "example", "of", "text", "justification."], 16) == ["This    is    an", "example  of text", "justification.  "]
text_justify(["Science", "is", "what", "we", "understand", "well", "enough", "to", "explain", "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do"], 20) == ["Science  is  what we", "understand      well", "enough to explain to", "a  computer.  Art is", "everything  else  we", "do                  "]
```

On the width-16 paragraph, `This`, `is`, and `an` use 8 letters and 2 gaps, so the 8 spaces split as 4 and 4. `example`, `of`, and `text` have 3 spaces for 2 gaps, so the left gap gets 2 and the right gap gets 1. `justification.` is the last line, so its 2 spare spaces go at the end. The width-20 paragraph does the same, including a last line that is `do` plus trailing spaces.

## Constraints

- A word fits on a line by itself. `width` is at least the longest word.
- Words are nonempty and contain no spaces.
- Up to `300` words in the tests.
- Leave `words` unchanged.

## In the interview

The last line is full of trailing spaces, not stretched gaps. What would go wrong if you fully justified it too?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 200
```
