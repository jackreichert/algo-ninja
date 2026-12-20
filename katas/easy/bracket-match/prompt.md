# Bracket match

Decide whether the brackets in `text` form complete, correctly nested pairs. The allowed pairs are `()`, `[]` and `{}`.

## Contract

```python
def brackets_match(text: str) -> bool:
```

```javascript
export function bracketsMatch(text) {}
```

Return `True` if every bracket belongs to a matching pair. Pairs may be nested or side by side, but they cannot cross. The empty string is valid.

Return `False` for unmatched or mismatched brackets and for any other character, including whitespace.

## Examples

```python
brackets_match("([]){}") is True
brackets_match("([)]") is False
brackets_match("(") is False
brackets_match("") is True
brackets_match("a") is False
```

In `([)]`, the round pair closes while the square pair inside it is still open.

## Constraints

- `0 <= len(text) <= 100_000`
- Aim for one pass and O(n) extra memory.

## In the interview

How would you report the first position where a valid completion becomes impossible? What would you report if the string ends with an unfinished pair?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 14
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
