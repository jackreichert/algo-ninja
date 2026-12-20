# First unique

Return the earliest character in `text` that occurs exactly once in the entire string.

## Contract

```python
def first_unique(text: str) -> str | None:
```

```javascript
export function firstUnique(text) {}
```

Matching is case-sensitive, and spaces count as characters. Return the character itself. If none qualifies, including when the string is empty, return `None` in Python or `null` in JavaScript.

## Examples

```python
first_unique("abacab") == "c"
first_unique("aabb") is None
first_unique("") is None
first_unique("Aa") == "A"
```

In `"abacab"`, both `a` and `b` repeat. In `"Aa"`, both characters qualify, so the earlier one wins.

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
