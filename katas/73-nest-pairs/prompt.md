# Nest pairs

Write every string of `pairs` matched bracket pairs. The strings use only `(` and `)`. Order them by this rule: at each step, try an opener before a closer. `pairs` of 2 yields `["(())", "()()"]`.

## Contract

```python
def nest_pairs(pairs: int) -> list[str]:
```

```javascript
export function nestPairs(pairs) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Raise `ValueError` when `pairs < 0`. Zero pairs yields one string, the empty string.

## Examples

```python
nest_pairs(2) == ["(())", "()()"]
nest_pairs(1) == ["()"]
nest_pairs(0) == [""]
```

## Constraints

- `0 <= pairs <= 8`
- The number of strings is the Catalan number. Do not generate illegal strings and filter them.

## In the interview

You may place a closer only when an opener is still unmatched. How does that one rule replace checking the finished string?

```bash
uv run dojo test 73
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
