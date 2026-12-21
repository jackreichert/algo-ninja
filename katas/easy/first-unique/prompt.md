# First unique

Return the earliest character in `text` that occurs exactly once in the whole string.

## What you are counting

Read the whole string before you choose. A character qualifies when its total count is exactly one. Among those, return the one that sits furthest left.

This is not the first character that was new at the moment you reached it. In `"abacab"`, `a` is new when it first appears, and `b` is new when it first appears. Both appear again later, so neither qualifies. `c` appears once, so the result is `"c"`.

Matching is case-sensitive. `A` and `a` are different characters. A space is a character. In `"  a "` the space occurs three times and `a` occurs once, so the result is `"a"`.

Count characters the way a reader counts them. `😀` is one character. In JavaScript, the string's `.length` counts that emoji as two units. Do not use that count. `"a😀a"` returns `"😀"`.

Return the character itself, as a one-character string. Return `None` in Python or `null` in JavaScript when no character occurs once, including when the string is empty.

## Contract

```python
def first_unique(text: str) -> str | None:
```

```javascript
export function firstUnique(text) {}
```

## Examples

```python
first_unique("abacab") == "c"
first_unique("aabb") is None
first_unique("") is None
first_unique("Aa") == "A"
first_unique("aabbc") == "c"
first_unique("x") == "x"
first_unique("  a ") == "a"
first_unique("zzy") == "y"
first_unique("a😀a") == "😀"
```

In `"Aa"`, both characters occur once, so the earlier one, `"A"`, wins. In `"aabb"`, every character occurs twice. In `"aabbc"` and `"zzy"`, the unique character is the last one.

## Constraints

- `0 <= len(text) <= 100_000`
- Aim for one or two passes and O(k) memory, where k is the number of distinct characters.

## In the interview

Characters arrive one at a time. How would you report the first unique character after every arrival? Trace `aabcbc` and estimate the total work.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 24
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
