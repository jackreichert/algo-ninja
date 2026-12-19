# Bracket match

A string is a mix of round, square, and curly brackets: `()[]{}`. It matches when every opener has the right closer, in the right order, and nothing is left open.

## Contract

```python
def brackets_match(text: str) -> bool:
```

```javascript
export function bracketsMatch(text) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return `False` for any character outside those six brackets, including whitespace.

An empty string matches.

## Examples

```python
brackets_match("([]){}") is True
brackets_match("([)]") is False
brackets_match("(") is False
brackets_match("") is True
brackets_match("a") is False
```

## Constraints

- `0 <= len(text) <= 100_000`
- Aim for one pass and O(n) stack memory.

## In the interview

Two strings have the same number of each bracket. One is `([])` and the other is `([)]`. What information distinguishes them? How would you report the first offending position?

```bash
uv run dojo test 14
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
