# Nest pairs

Return all balanced strings made from exactly `pairs` opening parentheses and `pairs` closing parentheses.

## Contract

```python
def nest_pairs(pairs: int) -> list[str]:
```

```javascript
export function nestPairs(pairs) {}
```

Every `)` must match an earlier `(` that has not already been matched. Only these two characters are allowed.

Return each string once in lexicographic order, with `(` before `)` at the first difference. Zero pairs gives one string, `""`. Raise `ValueError` for negative `pairs`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
nest_pairs(2) == ["(())", "()()"]
nest_pairs(1) == ["()"]
nest_pairs(0) == [""]
```

For two pairs, `(())` comes before `()()` because they differ at the second character. `())(` is invalid even though the counts match.

## Constraints

- `0 <= pairs <= 8`
- Do not generate invalid strings and filter them afterward.

## In the interview

How would you count the valid strings without returning them? What would change about the space requirement?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 73
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
